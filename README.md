# Mondalux mobile apps: App Store and Google Play

This folder holds two native apps, each ready to build for both stores:

| Folder | Store name | Bundle / package ID | Loads |
|---|---|---|---|
| `MondaluxApp` | Mondalux | `com.mondalux.mondaai` | https://mondalux-ai-hub.base44.app |
| `InfraGuardApp` | InfraGuard AI | `com.mondalux.infraguard` | https://smart-infra-shield.base44.app |

Each app is a Capacitor 8 native shell around your live Base44 app. When you publish a change in Base44, the store apps show it straight away. You only need a new store build when the app's icon, name or permissions change.

What's already set up:
- Android targets API 36 (Android 16), which Google Play has required for new apps since 31 Aug 2026. Edge-to-edge system bars are handled.
- iOS is iPhone-only, so you don't need iPad screenshots. Export compliance is pre-answered (`ITSAppUsesNonExemptEncryption = NO`).
- Your brand colours are applied to the splash screen, the icons (adaptive on Android) and the status bar.
- There's a branded offline screen with a "Try again" button. Apple reviewers do test this.
- Links to outside sites open in the phone's browser. Base44, Apple, Microsoft and Facebook sign-in pages stay inside the app.
- InfraGuard asks for camera, photo and location permission with plain-English reasons, for the live map and inspection and document uploads.
- A native **Account & privacy** button (⚙, bottom-left) opens Privacy, Terms, Support and **Delete my account**. Both stores require in-app account deletion. The button comes from `www/shell-inject.js`, which `MainActivity.java` (Android) and `MainViewController` in `AppDelegate.swift` (iOS) inject into each page.
- The Google sign-in button is hidden **inside the apps only**, because Google blocks its sign-in in embedded app browsers. Email/password and Sign in with Apple (now turned on in Base44) work in the app. The website is unchanged.
- Release signing for Android, plus cloud build workflows for both stores in `.github/workflows/`.

---

## 1. One-time setup (about 30 minutes)

### A. Put the code on GitHub
1. Create a **private** GitHub repo, for example `mondalux-mobile`.
2. Upload this whole folder to it. The `.gitignore` already keeps keys and `node_modules` out.

### B. Android secrets (Settings → Secrets and variables → Actions → New repository secret)
Open `SECRETS.txt` from the separate **private keys** download and add these 8 secrets:

`MONDALUX_KEYSTORE_B64`, `MONDALUX_KEYSTORE_PASSWORD`, `MONDALUX_KEY_ALIAS`, `MONDALUX_KEY_PASSWORD`,
`INFRAGUARD_KEYSTORE_B64`, `INFRAGUARD_KEYSTORE_PASSWORD`, `INFRAGUARD_KEY_ALIAS`, `INFRAGUARD_KEY_PASSWORD`

For each `*_KEYSTORE_B64` secret, paste the whole contents of the matching `.jks.b64.txt` file.

> Back up the `.jks` files and `SECRETS.txt` somewhere safe, such as a password manager. These are your **upload keys**. Play App Signing can reset a lost upload key, but only after a support request.

### C. Apple secrets
1. In App Store Connect, go to **Users and Access → Integrations → App Store Connect API**. Create a key with **Admin** access. Admin is needed so the build can create signing certificates automatically.
2. Add these 4 GitHub secrets:
   - `ASC_KEY_ID`: the key ID
   - `ASC_ISSUER_ID`: the issuer ID shown above the keys list
   - `ASC_KEY_P8`: the full text of the downloaded `AuthKey_XXXX.p8` file
   - `APPLE_TEAM_ID`: your 10-character Team ID (developer.apple.com → Membership)

### D. Create the app records (once per app)
- **Apple:** at developer.apple.com → Identifiers, register `com.mondalux.mondaai` and `com.mondalux.infraguard`. Then in App Store Connect → Apps → **+ New App**, create each app with its bundle ID.
- **Google Play:** in Play Console → **Create app**, create "Mondalux" and "InfraGuard AI". Keep **Play App Signing** on (the default).

---

## 2. Build and upload

GitHub → **Actions** tab:

- **Android release (Google Play .aab):** choose the app and the version, then run it. Download the `.aab` from the run's Artifacts. Your **first** upload for each app has to be done by hand in Play Console (Testing → Internal testing → Create release). After that you can tick `upload_to_play`. This needs a `PLAY_SERVICE_ACCOUNT_JSON` secret from a Google Cloud service account that has been given access in Play Console.
- **iOS release (App Store Connect / TestFlight):** choose the app and the version, then run it. The build appears in TestFlight in about 10–20 minutes. From there, attach it to the App Store version and submit.

Build numbers go up automatically with each run.

## 3. Changing icons or splash screens
The icons are clean placeholder monograms. To use your real logos, replace `assets/icon-only.png` (1024×1024, no transparency) in each app folder, and `assets/icon-foreground.png` too if you like. Then run:

```bash
npm install
npm run assets   # regenerates every Android/iOS icon and splash size
npx cap sync
```

Commit the result and run the workflows again. Your current logos are at:
- Mondalux: https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/697e9d1396cbf00ed36bea83/782243520_WhatsAppImage2026-02-03at030715.jpeg
- InfraGuard: https://media.base44.com/images/public/69b1cfb3d787bbdc9a8994d7/8c0443940_logo.png

## 4. Building on your own computer (optional)
You'll need Node 24 or newer, Android Studio for Android, and a Mac with Xcode 26 for iOS. In an app folder, run `npm install && npx cap sync`, then `npm run android` or `npm run ios` to open the project.

See `STORE-LAUNCH-PACK.md` for listing copy, privacy answers, reviewer notes, and the open items that will cause a rejection if they're not done.

---

## Signing keys are stored in this private repo
By the owner's choice, the Android upload keys are kept in `signing/`, with their passwords in each app's `android/keystore.properties`. Every push to `main` that changes an app runs **Signed Android release (auto on push)**. That workflow publishes a GitHub Release with signed `.aab` files (for Play Console) and `.apk` files (for testing).

- Upload-key SHA-1 fingerprints: Mondalux `8B:E4:E8:66:F7:6B:71:31:9C:F7:77:C1:C0:F8:48:33:E8:CD:17:C1` · InfraGuard `89:FA:C0:3F:60:B3:E3:47:A4:CE:06:C9:E3:2A:7C:D3:FA:71:D9:06`
- Keep this repo **private**. If anyone you didn't intend gets access, reset the upload key in Play Console → Test and release → App integrity → App signing → "Request upload key reset".
