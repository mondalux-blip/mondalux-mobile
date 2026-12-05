# Store launch pack: Mondalux & InfraGuard AI
Prepared 5 December 2026. Copy and paste these answers into App Store Connect and Google Play Console.

## Requirements status

| Requirement | Store | Status |
|---|---|---|
| Target Android 16 / API 36 (required since 31 Aug 2026) | Play | ✅ Done (Capacitor 8) |
| Built with current Xcode / iOS SDK | Apple | ✅ Done: workflow uses latest stable Xcode |
| Privacy policy URL | Both | ✅ Live: https://mondalux.wordpress.com/app-privacy/ |
| Terms of use | Apple (recommended) | ✅ Live: https://mondalux.wordpress.com/app-terms/ |
| Support URL | Apple | ✅ Live: https://mondalux.wordpress.com/app-support/ |
| Account deletion started inside the app (Apple 5.1.1(v), Play) | Both | ✅ Native **Account & privacy** button (⚙, bottom-left) → Delete my account |
| Account deletion web URL | Play | ✅ Live: https://mondalux.wordpress.com/delete-account/ (form emails mondalux@gmail.com) |
| Sign in with Apple when Google sign-in is offered (Apple 4.8) | Apple | ✅ Turned on in both Base44 apps |
| Google sign-in, which Google blocks inside apps | Both | ✅ Hidden inside the store apps only; still on the website |
| Permission explanations (camera, photos, location) | Apple | ✅ Added; location for InfraGuard only |
| Export compliance (encryption) | Apple | ✅ Pre-answered: standard HTTPS only |
| Offline handling, splash, icons | Both | ✅ Done (placeholder monogram icons) |
| Not a bare website wrapper (Apple 4.2) | Apple | ⚠️ Reduced risk: native menu, offline screen, native sign-in and permission handling. Adding push notifications later strengthens this further. |
| In-page disclaimers and mobile layout polish inside the Base44 apps | Both | ⏳ **Blocked by your Base44 monthly message limit.** The prompts are ready (see "Base44 follow-up" below). Disclaimers are already in the Terms and in the store descriptions. |

### You need to do these (they need your accounts or decisions)
1. **Process deletion requests.** Each request arrives by email at mondalux@gmail.com. Delete the user in Base44 (app → Users) within 7 days, then reply to confirm.
2. **Reviewer demo account: created** in both apps as `mondalux+review@gmail.com`. It's a Gmail alias, so its emails reach mondalux@gmail.com. Set its password: on each app's sign-in page, choose "Forgot password", enter that address, and follow the email. Then put the email and password in the review notes below.
3. **Screenshots: done.** See Store-Screenshots.zip: 4 iPhone 6.9" (1320×2868) and 4 Android (1080×1920) per app, plus the feature graphics. Mondalux screens still show the "Edit with Base44" badge. The badge is now switched off but only disappears once Mondalux is republished; then re-shoot by pushing a change to `tools/screens/` in the repo.
3b. **Signed Android bundles: done.** mondalux-1.0.0-1.aab and infraguard-1.0.0-1.aab (repo Releases). iOS builds wait for the Apple API key and Team ID.
4. **Google Play testing rule.** If your Play developer account is a **personal** account created after Nov 2023, Google requires a closed test with at least 12 testers for 14 days before production. An **organisation** account (needs a D-U-N-S number for Mondalux Limited) skips this.
5. Optional: swap in your real logos (see README §3).

---

## App 1: Mondalux

| Field | Value |
|---|---|
| App name (≤30) | Mondalux: AI Investment Hub |
| iOS subtitle (≤30) | AI insights for every sector |
| Bundle / package ID | com.mondalux.mondaai |
| Category | Business (primary), Finance (secondary) |
| Age rating | 4+ / Everyone (no objectionable content) |
| Price | Free |
| Support URL | https://mondalux.wordpress.com/app-support/ |
| Marketing URL | https://mondalux.wordpress.com/ |
| Privacy URL | https://mondalux.wordpress.com/app-privacy/ |
| Copyright | © 2026 Mondalux Limited |

**Play short description (≤80):**
AI insights on sectors and portfolios for Africa-focused investors and teams.

**iOS keywords (≤100):**
investment,AI,insights,portfolio,sectors,Africa,Nigeria,market,analysis,business,strategy,MondaAI

**Full description:**
Mondalux brings AI-driven market intelligence to investors, founders and business teams, with a focus on African and emerging markets.

• Sector dashboards: growth, risk level, trend and an AI opportunity score for each sector
• AI insights: opportunities, risks and trends ranked by priority and confidence
• Portfolio tracking: organise portfolios by sector and follow allocation and performance
• MondaAI: ask questions and get structured analysis
• One account across the Mondalux web platform and the app

Mondalux is built by Mondalux Limited, an Africa-anchored, AI-first group working across PropTech, AI Labs, advisory and digital commerce.

Important: Mondalux provides information and AI-generated analysis only. It is not investment, financial, legal or tax advice, and it does not execute trades or hold funds.

**Google Play financial features declaration:** answer that the app does **not** provide financial services such as trading, lending, payments or banking. It offers informational analysis and portfolio tracking only.

---

## App 2: InfraGuard AI

| Field | Value |
|---|---|
| App name (≤30) | InfraGuard AI |
| iOS subtitle (≤30) | Asset monitoring & PropShield |
| Bundle / package ID | com.mondalux.infraguard |
| Category | Business (primary), Productivity (secondary) |
| Age rating | 4+ / Everyone |
| Price | Free |
| Support / Marketing / Privacy URLs | same as above |
| Copyright | © 2026 Mondalux Limited |

**Play short description (≤80):**
Monitor infrastructure assets and verify property documents with AI alerts.

**iOS keywords (≤100):**
infrastructure,inspection,asset,monitoring,work orders,property,verification,fraud,land,Nigeria,AI

**Full description:**
InfraGuard AI helps infrastructure, facilities and property teams see what is happening on their sites and act fast.

• Live map of assets such as roads, bridges, pipelines, vehicles, equipment and buildings, with health scores
• Inspections with photos and AI analysis
• Work orders: assign, prioritise and track to completion
• Alerts for health, maintenance, geofence and inspection events
• Team management and analytics

PropShield Verify, built in, helps buyers, owners, agents and banks reduce property-fraud risk:
• Submit a parcel for verification with title documents and identity checks
• Duplicate-sale detection and risk scoring
• A clear verification report with findings and a recommendation
• Alerts by in-app message, email, SMS or WhatsApp

Important: PropShield verifies and monitors. It does not issue or guarantee title, and it does not replace an official land-registry search or legal advice.

---

## Privacy answers (same for both apps unless noted)

### Apple: App Privacy ("nutrition label")
- **Tracking:** No. Data is not used to track users.
- **Data linked to the user, used for App Functionality:**
  - Contact Info: Name, Email Address, Phone Number (from forms and alert preferences)
  - User Content: Other User Content (portfolios, assets, inspections); **InfraGuard also:** Photos or Videos, and documents (choose "Other User Content")
  - Identifiers: User ID
  - **InfraGuard only:** Location → Precise Location (optional, used for the map)
- **Diagnostics:** Crash Data, not linked to the user, used for App Functionality
- Not used for advertising or third-party marketing.

### Google Play: Data safety
- Data collected: Yes. Data shared: No (service providers acting for you don't count as sharing).
- Encrypted in transit: **Yes**. Users can request deletion: **Yes** (URL above).
- Personal info: Name, Email, Phone number, User IDs → collected, required for account, used for App functionality and Account management
- **Mondalux:** App activity → Other user-generated content
- **InfraGuard:** Photos; Files and docs; Location (approximate and precise, optional); App activity → Other user-generated content
- App info and performance: Crash logs (optional, App functionality)

### Content rating questionnaire (both)
No violence, sexual content, gambling, drugs or profanity. No user-to-user public sharing. Mondalux: not a real-money or financial-trading app → **Everyone / 4+**.

### Apple: Sign-in and encryption
- Sign in with Apple: enabled.
- Encryption: "None of the algorithms mentioned above" (HTTPS only). This is already set in the build.

---

## Reviewer notes (paste into "App Review Information" or "App access")

```
Demo account: review@mondalux.com / <PASSWORD YOU SET>   (please replace)

The app requires an internet connection. To delete an account: tap the gear
(Account & privacy) button at the bottom-left of any screen → "Delete my account".
That opens our deletion page, where the request is completed and confirmed by email
within 7 days. Privacy policy, terms and support are in the same menu.

[Mondalux]  Information and AI analysis only; no trading, payments or custody of funds.
[InfraGuard] Location is requested only when the user opens the live map. Camera and
photos are used only when the user chooses to upload an inspection photo or document.
```

---

## Base44 follow-up (when message credits reset or the plan is upgraded)
These two builder requests are ready to resend. Claude can run them for you. They add:
- a built-in "Delete my account" button that deletes data immediately, so you don't process requests by hand
- public /privacy, /terms, /support and /delete-account pages inside each app
- "Not financial advice" notes on Mondalux's Dashboard, Insights and Portfolio pages, and the title disclaimer on PropShield reports
- mobile layout and safe-area polish, and location asked only on the map (InfraGuard)
