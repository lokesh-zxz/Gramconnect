# GramConnect4.0

An Android guide to rural welfare schemes in Tamil Nadu. Browse schemes in English or Tamil, check potential eligibility, bookmark schemes, and track document preparation. Official portals handle applications. GramConnect is an independent student project.

## Project layout

- Main.java, AndroidManifest.xml and res/ implement the Android WebView wrapper and sign-in callback.
- assets/index.html contains the interface, embedded village image, fallback scheme directory, authentication and profile flows.
- directory.sql defines scheme lookup and account progress. gram.sql adds the encrypted private profile and verification functions.
- figma/ contains the earlier Figma development plugin. Import its manifest in Figma Desktop. It is a design prototype and may differ from the app.

## Configure a separate Supabase project

1. Enable Vault and pgcrypto. Run directory.sql and gram.sql once on a fresh project. The bundled directory works without seed rows. Remote titles require matching scheme codes and official URLs.
2. Replace your-project-ref in Main.java and assets/index.html and YOUR_SUPABASE_PUBLISHABLE_KEY in assets/index.html with your project reference and public client key. Keep admin keys, Google secrets and SMTP credentials off the client.
3. Enable Google and email authentication. Configure the Google web client with the Supabase callback URL. Allow gramconnectsync://auth/callback in the Supabase redirect list.
4. Configure a verified SMTP sender in Supabase Auth. Use otp.html for the Magic link or OTP template and set the subject to Your GramConnect sign-in code.
5. Sign in, enter the emailed code and open Account → My profile. Only use fictional IDs for development. The profile key is server-managed. This prototype has not had a production security review.

## Windows build

Use PowerShell with JDK 17 in java/<jdk-folder>/bin, Android build tools 35 in bt/android-15 and Android platform 35 in sdk/android-35. Run ./build.ps1 from the repository root. It creates a local debug key and verifies GramConnectSync-v4.apk. A different signing key cannot update a previously installed build. Keep your signing key private.

## Tests

With Node.js 22 installed, run npm install and npm test. The UI test simulates successful and failed OTP entry and profile saves. The progress test simulates synchronization. Neither sends email. Test real sign-in and delivery separately on Android before deployment.
