"""Build/verify MinneTrail on the dedicated Windows runner. No release publishing."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

CERT_SHA = '008801eb1da9ff898eff1cc7aeab29e834d2f31e1a1e9c708d5c060fdd8bc1e4'
BUNDLETOOL_SHA = 'a099cfa1543f55593bc2ed16a70a7c67fe54b1747bb7301f37fdfd6d91028e29'
CHECKS = ['coloring', 'family-book', 'seasons', 'hold-reset', 'updates', 'play-safety', 'cities', 'city-photos', 'family-missions', 'admob']


def run(*args, cwd=None, capture=False, input=None):
    args = [str(arg) for arg in args]
    command = shutil.which(args[0]) or args[0]
    args[0] = command
    if os.name == 'nt' and command.lower().endswith(('.cmd', '.bat')):
        args = [os.environ.get('COMSPEC', 'cmd.exe'), '/d', '/c', *args]
    try:
        result = subprocess.run(args, cwd=cwd, check=True, text=True, encoding='utf-8', input=input,
                                errors='replace', stdout=subprocess.PIPE if capture else None)
    except subprocess.CalledProcessError as error:
        if capture and error.stdout:
            print(error.stdout[-12000:], flush=True)
        raise
    return result.stdout or ''


def sha(path):
    with Path(path).open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def set_env(key, value):
    with open(os.environ['GITHUB_ENV'], 'a', encoding='utf-8') as stream:
        stream.write(f'{key}={value}\n')


def copy_checkout(checkout, source):
    def ignore(directory, names):
        ignored = {name for name in names if name in {'.git', 'node_modules', '__pycache__'} or name.endswith('.pyc')}
        if Path(directory) == checkout:
            ignored.update(set(names) & {'android', 'dist', '.expo', '.model-cache', 'runner-output'})
        return ignored
    shutil.copytree(checkout, source, ignore=ignore)


def prepare():
    if os.name != 'nt':
        raise RuntimeError('This workflow requires the registered Windows runner')
    # CMake/Ninja need shorter paths than the normal Actions checkout on Windows.
    root = Path(Path(os.environ['RUNNER_WORKSPACE']).anchor) / 'mtb-minnetrail'
    marker = root / '.minnetrail-build-root'
    if root.exists() and (not marker.exists() or marker.read_text(encoding='utf-8').strip() != 'tdavor/MinneTrail'):
        raise RuntimeError(f'Refusing to use an existing unmarked or foreign directory: {root}')
    root.mkdir(exist_ok=True)
    marker.write_text('tdavor/MinneTrail\n', encoding='utf-8')
    source = root / 'src'
    if source.exists():
        shutil.rmtree(source)
    checkout = Path(os.environ['GITHUB_WORKSPACE'])
    copy_checkout(checkout, source)
    for key, value in {
        'MINNETRAIL_BUILD_ROOT': root,
        'MINNETRAIL_SOURCE_ROOT': source,
        'ANDROID_HOME': root / 'sdk',
        'ANDROID_SDK_ROOT': root / 'sdk',
        'GRADLE_USER_HOME': root / 'gradle',
    }.items():
        set_env(key, value)
    print(f'Dedicated build directory: {source}', flush=True)


def sdk_directory(root):
    # A cached SDK can belong to a different Windows account or have broken ACLs.
    # Never change its permissions or delete it: use a separate project cache.
    directory = root / 'sdk'
    try:
        (directory / 'cmdline-tools/16.0/bin/sdkmanager.bat').exists()
    except PermissionError:
        directory = root / 'sdk-runner'
        print(f'Cached Android SDK is inaccessible; using {directory}', flush=True)
        # Fail clearly if the recovery cache is also inaccessible.
        (directory / 'cmdline-tools/16.0/bin/sdkmanager.bat').exists()
    return directory


def sdk(root):
    directory = sdk_directory(root)
    for key in ['ANDROID_HOME', 'ANDROID_SDK_ROOT']:
        os.environ[key] = str(directory)
        set_env(key, directory)
    tools = directory / 'cmdline-tools/16.0'
    manager = tools / 'bin/sdkmanager.bat'
    if not manager.exists():
        with tempfile.TemporaryDirectory(prefix='android-tools-', dir=root) as temp:
            temp = Path(temp)
            archive = temp / 'commandline-tools.zip'
            urllib.request.urlretrieve('https://dl.google.com/android/repository/commandlinetools-win-12266719_latest.zip', archive)
            if sha(archive) != 'f9088c04a44f1f37a8a3a228a7663e11ae9445fa07529c96cef38acb985a88f3':
                raise RuntimeError('Android command-line tools checksum mismatch')
            with zipfile.ZipFile(archive) as zipped:
                zipped.extractall(temp / 'unpacked')
            tools.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(temp / 'unpacked/cmdline-tools', tools)
    run(manager, '--licenses', input='y\n' * 200, capture=True)
    run(manager, 'platform-tools', 'platforms;android-36', 'build-tools;36.0.0',
        'ndk;27.1.12297006', 'cmake;3.22.1')
    with open(os.environ['GITHUB_PATH'], 'a', encoding='utf-8') as stream:
        stream.write(str(directory / 'platform-tools') + '\n')
        stream.write(str(tools / 'bin') + '\n')
    print('Android SDK, NDK and CMake are ready.', flush=True)


def model(source, root):
    requirements = source / 'scripts/drawings/requirements.txt'
    torch = next(line for line in requirements.read_text().splitlines() if line.startswith('torch=='))
    # The per-project environment is independent of other runners on this PC.
    venv = root / 'model-python'
    if not (venv / 'Scripts/python.exe').exists():
        run(sys.executable, '-m', 'venv', venv)
    python = venv / 'Scripts/python.exe'
    run(python, '-m', 'pip', 'install', '--disable-pip-version-check', '--index-url',
        'https://download.pytorch.org/whl/cpu', torch)
    rest = [line.strip() for line in requirements.read_text().splitlines()
            if line.strip() and not line.startswith(('#', 'torch=='))]
    run(python, '-m', 'pip', 'install', '--disable-pip-version-check', *rest)
    cache = source / '.model-cache'
    cache.mkdir(exist_ok=True)
    weights = root / 'informative-style1.pth'
    if weights.exists():
        shutil.copy2(weights, cache / weights.name)
    run(python, 'scripts/prepare-drawing-model.py', cwd=source)
    shutil.copy2(cache / weights.name, weights)
    run(python, 'scripts/check-drawing-model.py', cwd=source)


def verify_model(archive, member, source):
    with zipfile.ZipFile(archive) as zipped:
        with zipped.open(member) as stream:
            actual = hashlib.file_digest(stream, 'sha256').hexdigest()
    expected = source / 'modules/informative-drawings/android/src/main/assets/models/informative-style1.onnx'
    if actual != sha(expected):
        raise RuntimeError('Packaged offline drawing model mismatch')


def gradle_tasks():
    tasks = [':informative-drawings:testReleaseUnitTest', ':app:assembleRelease']
    if os.environ.get('MINNETRAIL_BUILD_AAB', 'false').lower() == 'true':
        tasks.append(':app:bundleRelease')
    return tasks


def build(source, root):
    run('npm.cmd', 'ci', cwd=source)
    nested = source / 'node_modules/expo/node_modules/expo-font'
    if nested.is_dir():
        top = source / 'node_modules/expo-font'
        if top.exists():
            shutil.rmtree(top)
        shutil.move(nested, top)
    run('npm.cmd', 'run', 'typecheck', cwd=source)
    for check in CHECKS:
        run('node', f'scripts/check-{check}.cjs', cwd=source)
    run('npx.cmd', 'expo', 'prebuild', '--platform', 'android', '--no-install', cwd=source)
    gradle = source / 'android/app/build.gradle'
    content, replacements = re.subn(r'signingConfig\s+signingConfigs\.debug',
                                    'signingConfig null', gradle.read_text(encoding='utf-8'))
    if not replacements:
        raise RuntimeError('Generated signing configuration changed; refusing a debug-signed release')
    gradle.write_text(content, encoding='utf-8')
    run(source / 'android/gradlew.bat', *gradle_tasks(), '--no-daemon', '--max-workers=2',
        '-PreactNativeArchitectures=arm64-v8a,armeabi-v7a', cwd=source / 'android')
    apk = source / 'android/app/build/outputs/apk/release/app-release-unsigned.apk'
    if not apk.exists():
        apk = apk.with_name('app-release.apk')
    aapt = Path(os.environ['ANDROID_HOME']) / 'build-tools/36.0.0/aapt.exe'
    identity = run(aapt, 'dump', 'badging', apk, capture=True)
    config = json.loads((source / 'app.json').read_text(encoding='utf-8'))['expo']
    for value in ["package: name='se.minnetrail.app'", "application-label:'MinneTrail'",
                  f"versionName='{config['version']}'", f"versionCode='{config['android']['versionCode']}'"]:
        if value not in identity:
            raise RuntimeError('Android application identity mismatch: ' + value)
    autolinking = run('npx.cmd', 'expo-modules-autolinking', 'resolve', '--platform', 'android', '--json',
                       cwd=source, capture=True)
    if 'se.minnetrail.drawings.InformativeDrawingsModule' not in autolinking:
        raise RuntimeError('Offline drawing module is missing')
    verify_model(apk, 'assets/models/informative-style1.onnx', source)
    output = Path(os.environ['GITHUB_WORKSPACE']) / 'runner-output'
    output.mkdir(exist_ok=True)
    shutil.copy2(apk, output / f'unsigned-{os.environ["EXPO_PUBLIC_DISTRIBUTION"]}.apk')
    print('Android identity, autolinking and packaged offline model verified.', flush=True)


def validate_play(bundle, tool, source):
    run('java', '-jar', tool, 'validate', f'--bundle={bundle}')
    manifest = ET.fromstring(run('java', '-jar', tool, 'dump', 'manifest', f'--bundle={bundle}', capture=True))
    namespace = '{http://schemas.android.com/apk/res/android}'
    config = json.loads((source / 'app.json').read_text(encoding='utf-8'))['expo']
    if (manifest.attrib['package'] != 'se.minnetrail.app' or
        manifest.attrib[namespace + 'versionCode'] != str(config['android']['versionCode']) or
        manifest.attrib[namespace + 'versionName'] != config['version'] or
        manifest.find('application').attrib.get(namespace + 'debuggable', 'false') != 'false'):
        raise RuntimeError('Play bundle identity/version mismatch')
    permissions = {item.attrib.get(namespace + 'name', '') for item in manifest.findall('uses-permission')}
    forbidden = ['ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION', 'ACCESS_BACKGROUND_LOCATION',
                 'REQUEST_INSTALL_PACKAGES', 'AD_ID', 'ACCESS_ADSERVICES_AD_ID', 'ACCESS_ADSERVICES_ATTRIBUTION', 'ACCESS_ADSERVICES_TOPICS']
    if any(permission.endswith('.' + name) for permission in permissions for name in forbidden):
        raise RuntimeError('Unexpected sensitive permission in Play bundle')
    verify_model(bundle, 'base/assets/models/informative-style1.onnx', source)


def sign(source, root):
    version = json.loads((source / 'app.json').read_text(encoding='utf-8'))['expo']['version']
    if not re.fullmatch(r'\d+\.\d+\.\d+', version):
        raise RuntimeError('Invalid app version')
    tag = 'v' + version
    requested = os.environ.get('RELEASE_TAG', '')
    if requested and requested != tag:
        raise RuntimeError('Release tag does not match app version')
    output = Path(os.environ['GITHUB_WORKSPACE']) / 'runner-output'
    distribution = os.environ['EXPO_PUBLIC_DISTRIBUTION']
    unsigned = output / f'unsigned-{distribution}.apk'
    with tempfile.TemporaryDirectory(prefix='minnetrail-sign-', dir=os.environ['RUNNER_TEMP']) as temp:
        temp = Path(temp)
        key, cert = temp / 'key.pk8', temp / 'cert.der'
        key.write_bytes(base64.b64decode(os.environ['SIGNING_KEY_BASE64'], validate=True))
        cert.write_bytes(base64.b64decode(os.environ['SIGNING_CERT_BASE64'], validate=True))
        if sha(cert) != CERT_SHA:
            raise RuntimeError('Signing certificate differs from the installed MinneTrail app')
        signer = Path(os.environ['ANDROID_HOME']) / 'build-tools/36.0.0/apksigner.bat'
        apk = output / f'Vastkustbus-{tag}.apk'
        run(signer, 'sign', '--key', key, '--cert', cert, '--out', apk, unsigned)
        run(signer, 'verify', '--verbose', '--print-certs', apk)
        if distribution == 'play' and ':app:bundleRelease' in gradle_tasks():
            tool = root / 'bundletool-1.18.3.jar'
            if not tool.exists():
                urllib.request.urlretrieve('https://github.com/google/bundletool/releases/download/1.18.3/bundletool-all-1.18.3.jar', tool)
            if sha(tool) != BUNDLETOOL_SHA:
                tool.unlink(missing_ok=True)
                raise RuntimeError('Bundletool checksum mismatch')
            bundle = source / 'android/app/build/outputs/bundle/release/app-release.aab'
            validate_play(bundle, tool, source)
            os.environ['MINNETRAIL_SIGN_PASS'] = secrets.token_hex(32)
            print('::add-mask::' + os.environ['MINNETRAIL_SIGN_PASS'], flush=True)
            store = temp / 'upload.p12'
            try:
                run('java', source / 'scripts/ci/MakeSigningStore.java', key, cert, store)
                signed = output / f'MinneTrail-{tag}.aab'
                run('jarsigner', '-keystore', store, '-storetype', 'PKCS12',
                    '-storepass:env', 'MINNETRAIL_SIGN_PASS', '-keypass:env', 'MINNETRAIL_SIGN_PASS',
                    '-sigalg', 'SHA256withRSA', '-digestalg', 'SHA-256', '-signedjar', signed,
                    bundle, 'minnetrail-upload')
                verification = run('jarsigner', '-J-Duser.language=en', '-J-Duser.country=US',
                                   '-verify', '-verbose', '-certs', signed, capture=True)
                if 'jar verified.' not in verification:
                    raise RuntimeError('AAB signature verification failed')
                certificate = run('keytool', '-J-Duser.language=en', '-printcert', '-jarfile', signed, capture=True)
                fingerprint = ':'.join(CERT_SHA[i:i+2] for i in range(0, 64, 2)).upper()
                if fingerprint not in certificate:
                    raise RuntimeError('AAB signer certificate mismatch')
                validate_play(signed, tool, source)
                signed.with_suffix('.aab.sha256').write_text(f'{sha(signed)}  {signed.name}\n', encoding='ascii')
            finally:
                os.environ.pop('MINNETRAIL_SIGN_PASS', None)
    print(f'Signed and verified {distribution} artifacts: {output}', flush=True)


def cleanup(root):
    # Remove generated work only; retain SDK/Gradle/model caches belonging to this runner.
    marker = root / '.minnetrail-build-root'
    if not marker.exists() or marker.read_text(encoding='utf-8').strip() != 'tdavor/MinneTrail':
        raise RuntimeError('Refusing cleanup outside the dedicated MinneTrail workspace')
    source = root / 'src'
    if source.exists():
        shutil.rmtree(source)
    output = Path(os.environ['GITHUB_WORKSPACE']) / 'runner-output'
    if output.exists():
        shutil.rmtree(output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('stage', choices=['prepare', 'sdk', 'model', 'build', 'sign', 'cleanup'])
    stage = parser.parse_args().stage
    if stage == 'prepare':
        prepare()
    else:
        root = Path(os.environ['MINNETRAIL_BUILD_ROOT'])
        source = Path(os.environ['MINNETRAIL_SOURCE_ROOT'])
        if stage == 'sdk': sdk(root)
        elif stage == 'model': model(source, root)
        elif stage == 'build': build(source, root)
        elif stage == 'sign': sign(source, root)
        elif stage == 'cleanup': cleanup(root)
