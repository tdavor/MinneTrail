# MinneTrail Windows runner

The repository runner is registered as `HPVELIKI`, with default labels `self-hosted`, `Windows`, `X64`. A custom `minnetrail` label is optional. Run it as a Windows service to reconnect after restarting the PC. The suggested registration directory is `C:\actions-runner-minnetrail`. Other project runners are independent.

`Check Android app` runs for owner-triggered pull requests from this repository and can be dispatched manually. Fork PRs and other actors cannot automatically run code on this PC. Both it and the tag/manual release workflow call the same Windows builder. The GitHub and Play builds run sequentially, with two Gradle workers. The small final release-upload job remains on GitHub Ubuntu; compilation runs on the PC.

The builder installs Node 22, JDK 17, Python 3.12, Android API/build-tools 36, NDK 27.1.12297006 and CMake 3.22.1. Python is downloaded by the pinned official Astral uv action into the project directory, with no global Python MSI installation, registry registration or system PowerShell policy changes. No Android Studio GUI or emulator is required. Git for Windows must be installed and available to the service (as with the existing runners).

Builds use a dedicated short directory at the runner workspace drive root, for example `C:\mtb-minnetrail`. It is marked `.minnetrail-build-root`; the scripts refuse to reuse an unmarked existing directory. This avoids deeply nested React Native/CMake paths. Existing SDKs, environment variables and other runner directories are not modified permanently.

Within that directory, `sdk`, `gradle`, `python`, `uv-cache`, `model-python` and the verified model weights are retained to speed up subsequent runs. Generated `src` contents (including node_modules, Android intermediates and APK/AAB files) are removed after artifact upload, including on failure. Artifact ZIPs on GitHub are retained for seven days. The first run downloads several GB of build tools and model dependencies; later runs reuse them. Keep enough free space for both retained dependencies and a native build.

The original signing secrets `ANDROID_SIGNING_KEY_BASE64` and `ANDROID_SIGNING_CERT_BASE64` are reused. The build verifies the existing certificate fingerprint, application ID, release version, native drawing module and model contents. Play AAB checks also reject location, APK-install and advertising-ID permissions. Signing files and the temporary PKCS12 store are removed in a finally block; credentials are never uploaded as artifacts. Java converts the existing DER key/certificate, so OpenSSL is not required on Windows.

PR builds upload `signed-apk-github`, `signed-apk-play` and `signed-google-play-bundle`; these do not overwrite a published app. A new matching `vX.Y.Z` tag builds both editions and publishes the GitHub APK and Play AAB. APK filenames retain `Vastkustbus-vX.Y.Z.apk` for updater compatibility; the installed name remains MinneTrail. APKs from the Play build are not used for GitHub updates. AABs are uploaded to Play Console separately.

To stop/start the Windows service, use Windows Services and select only the MinneTrail runner service. The PC must be on and awake to accept jobs. If it is offline, builds wait in the Actions queue.

References:
- https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners
- https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/configure-the-application
- https://github.com/android-actions/setup-android


## APK-only default (1.7.14)

PR and tag builds default to the signed GitHub APK only. The reusable builder's `build_aab` input defaults to `false`: it selects only the `github` matrix entry and excludes Gradle `:app:bundleRelease`. AAB signing/upload are skipped. A future manual release can explicitly set `build_aab: true` to include the Play edition; doing so restores both editions and Play validation. `build_only` still means unsigned output and is a separate option.
