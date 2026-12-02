# Builds and release

Default CI does not require Expo account credentials: immutable install, types, lint, dependency checks, Expo Doctor, Jest and Android/iOS JS export. Metro export is not APK/AAB/IPA compilation. Native development builds and release signing use the project's approved SDK, app IDs, credentials and platform tooling; EAS is optional and requires owner configuration. EAS example is guidance, not an automatic workflow. Verify release on device; no eas build/submit/update or store publishing by agents. Keep signing keys outside the repository and EXPO_PUBLIC_ values public.
