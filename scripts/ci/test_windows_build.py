import importlib.util
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import zipfile

spec = importlib.util.spec_from_file_location('builder', Path(__file__).with_name('windows-build.py'))
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)


class BuildSafetyTests(unittest.TestCase):
    def test_apk_only_default_never_schedules_aab_task(self):
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(builder.gradle_tasks(), [':informative-drawings:testReleaseUnitTest', ':app:assembleRelease'])
        for value in ['false', '', '0']:
            with patch.dict(os.environ, {'MINNETRAIL_BUILD_AAB':value}):
                self.assertNotIn(':app:bundleRelease', builder.gradle_tasks())
        with patch.dict(os.environ, {'MINNETRAIL_BUILD_AAB':'true'}):
            self.assertIn(':app:bundleRelease', builder.gradle_tasks())

    def test_sdk_reuses_accessible_cache(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.assertEqual(builder.sdk_directory(root), root / 'sdk')
            manager = root / 'sdk/cmdline-tools/16.0/bin/sdkmanager.bat'
            manager.parent.mkdir(parents=True)
            manager.write_text('cached')
            self.assertEqual(builder.sdk_directory(root), root / 'sdk')
            self.assertEqual(manager.read_text(), 'cached')

    def test_sdk_permission_denied_uses_separate_cache_without_acl_changes(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            blocked = root / 'sdk/cmdline-tools/16.0/bin/sdkmanager.bat'
            original_exists = Path.exists
            def exists(path):
                if path == blocked:
                    raise PermissionError('Access denied')
                return original_exists(path)
            with patch.object(Path, 'exists', exists):
                self.assertEqual(builder.sdk_directory(root), root / 'sdk-runner')
            self.assertFalse((root / 'sdk-runner').exists(), 'selection must not mutate any cache')

    def test_short_checkout_preserves_native_module_android_sources(self):
        with tempfile.TemporaryDirectory() as temp:
            checkout = Path(temp) / 'checkout'
            checkout.mkdir()
            for name in ['android/app/generated.txt', 'modules/informative-drawings/android/build.gradle',
                         'modules/informative-drawings/android/src/main/Module.kt', 'node_modules/dependency.txt']:
                path = checkout / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text('source')
            target = Path(temp) / 'short'
            builder.copy_checkout(checkout, target)
            self.assertFalse((target / 'android').exists())
            self.assertFalse((target / 'node_modules').exists())
            self.assertTrue((target / 'modules/informative-drawings/android/build.gradle').exists())
            self.assertTrue((target / 'modules/informative-drawings/android/src/main/Module.kt').exists())

    def test_cleanup_refuses_unmarked_or_foreign_directory(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / 'src').mkdir()
            (root / 'src/keep.txt').write_text('keep')
            with self.assertRaises(RuntimeError):
                builder.cleanup(root)
            (root / '.minnetrail-build-root').write_text('other-project')
            with self.assertRaises(RuntimeError):
                builder.cleanup(root)
            self.assertTrue((root / 'src/keep.txt').exists())

    def test_cleanup_only_removes_generated_minne_trail_files(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp) / 'project'
            root.mkdir()
            (root / '.minnetrail-build-root').write_text('tdavor/MinneTrail')
            for name in ['src', 'sdk', 'gradle', 'model-python']:
                (root / name).mkdir()
                (root / name / 'data').write_text('data')
            checkout = Path(temp) / 'checkout'
            (checkout / 'runner-output').mkdir(parents=True)
            other = Path(temp) / 'other-runner'
            other.mkdir()
            with patch.dict(os.environ, {'GITHUB_WORKSPACE':str(checkout)}):
                builder.cleanup(root)
            self.assertFalse((root / 'src').exists())
            self.assertFalse((checkout / 'runner-output').exists())
            for name in ['sdk', 'gradle', 'model-python']:
                self.assertTrue((root / name / 'data').exists())
            self.assertTrue(other.exists())

    def test_packaged_model_must_match_built_model(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            model = root / 'modules/informative-drawings/android/src/main/assets/models/informative-style1.onnx'
            model.parent.mkdir(parents=True)
            model.write_bytes(b'checked-model')
            apk = root / 'app.apk'
            with zipfile.ZipFile(apk, 'w') as archive:
                archive.writestr('assets/models/informative-style1.onnx', b'checked-model')
            builder.verify_model(apk, 'assets/models/informative-style1.onnx', root)
            model.write_bytes(b'different-model')
            with self.assertRaises(RuntimeError):
                builder.verify_model(apk, 'assets/models/informative-style1.onnx', root)

    def test_play_validation_rejects_sensitive_permissions_and_wrong_version(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / 'app.json').write_text('{"expo":{"version":"1.7.11","android":{"versionCode":27}}}')
            xml = '<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="se.minnetrail.app" android:versionCode="27" android:versionName="1.7.11">{permissions}<application /></manifest>'
            def check(document):
                with patch.object(builder, 'run', side_effect=['', document]), patch.object(builder, 'verify_model'):
                    builder.validate_play('bundle.aab', 'tool.jar', root)
            check(xml.format(permissions=''))
            for permission in ['ACCESS_FINE_LOCATION','ACCESS_BACKGROUND_LOCATION','REQUEST_INSTALL_PACKAGES','AD_ID']:
                with self.assertRaises(RuntimeError):
                    check(xml.format(permissions=f'<uses-permission android:name="android.permission.{permission}" />'))
            with self.assertRaises(RuntimeError):
                check(xml.format(permissions='').replace('versionCode="27"', 'versionCode="26"'))


if __name__ == '__main__':
    unittest.main()
