// Automatically generated from 04-legal-app/datenschutzerklaerung_app_en.md (draft; section 9.2 per v0.2 of 23 Dec 2026; minimum age, Leaves expiry, 14-day deadline and legal version per v0.3 of 23 Dec 2026, without internal review notes).
export const APP_PRIVACY_EN_TITLE = "Privacy Policy for the “KlimaKarma” App";

export function AppPrivacyEn() {
  return (
    <>
      <p className="text-xs text-subtle">
        In the event of any discrepancy, the{" "}
        <a href="/datenschutz" hrefLang="de">
          German version
        </a>{" "}
        prevails. The privacy policy for the website is available at{" "}
        <a href="/datenschutz/website" hrefLang="de">
          /datenschutz/website
        </a>{" "}
        (German).
      </p>

      <h2>1. Data Controller</h2>

      <p>
        <strong>Esmail &amp; Bross GbR</strong>
        <br />
        Elfriede-Bial-Strasse 1<br />
        40476 Düsseldorf
        <br />
        Germany
      </p>

      <p>
        <strong>Authorized Partners (Vertretungsberechtigte Gesellschafter):</strong> Timo Bross,
        Jalal Esmail, Gent Cungu
        <br />
        <strong>Legal Form:</strong> Civil-law partnership under German law (Gesellschaft
        bürgerlichen Rechts — not a registered eGbR; no VAT ID)
        <br />
        <strong>Email:</strong> <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
      </p>

      <p>
        We are not legally required to appoint a Data Protection Officer under Art. 37 GDPR / Sec.
        38 German Federal Data Protection Act (BDSG). For any privacy questions or requests, please
        contact us at{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        .
      </p>

      <h2>2. Overview of Data Processing</h2>

      <p>
        In the KlimaKarma app, you collect “Leaves” for verified sustainable actions and purchases
        at participating local partners (such as cafés and shops) and redeem them for rewards or
        discounts. We process only the data necessary to provide your account, credit and redeem
        Leaves, prevent abuse, and operate optional features that you actively enable.
      </p>

      <p>
        Partners receive aggregated statistics in their partner reports. Individual user profile
        details are not generally disclosed to partners; during an in-store purchase or reward
        redemption, only your member code or redemption code is processed to record the transaction
        (see Section 5).
      </p>

      <h2>3. Technical Infrastructure and Hosting (Supabase)</h2>

      <p>
        For our database, user authentication, file storage, and server-side functions (Edge
        Functions), we use <strong>Supabase</strong> (contracting entity:{" "}
        <strong>Supabase Pte. Ltd.</strong>, 65 Chulia Street #38-02/03, OCBC Centre, Singapore
        049513; technical support including via its affiliate <strong>Supabase, Inc.</strong>, USA)
        as a data processor pursuant to Art. 28 GDPR.
      </p>

      <ul>
        <li>
          <strong>Data Location:</strong> EU region <code>eu-central-1</code> (Frankfurt am Main,
          Germany).
        </li>
        <li>
          <strong>International Data Transfers:</strong> Application data is stored within the
          European Union. Because the contracting entity is established in Singapore and access from
          third countries (in particular Singapore and the USA) cannot be excluded in connection
          with support, infrastructure operations, or sub-processors, any third-country transfer
          relies on <strong>EU Standard Contractual Clauses (SCCs)</strong> pursuant to Art.
          46(2)(c) GDPR together with a Transfer Impact Assessment (TIA) and supplementary technical
          and organizational safeguards.
        </li>
        <li>
          <strong>Server and Gateway Logs:</strong> When your device communicates with our backend
          APIs, the API gateway logs technical connection data (in particular IP address, timestamp,
          requested endpoint, status code, and approximate IP-based location metadata such as
          country, city, or postal code). These logs are used strictly for operational security and
          troubleshooting and are automatically purged on a short-term basis in accordance with
          platform retention settings.
        </li>
      </ul>

      <h2>4. Account, Authentication, and System Emails</h2>

      <h3>4.1 Data Processed</h3>

      <ul>
        <li>
          <strong>Minimum age:</strong> The minimum age for using the app is{" "}
          <strong>16 years</strong>. Persons under 16 may not use the app on their own. 16 is the age
          from which a person in Germany can consent on their own to the processing of personal data
          for information society services (Art. 8 GDPR).
        </li>
        <li>
          <strong>Authentication Data:</strong> Email address, password (stored strictly as a
          cryptographic hash) or one-time sign-in link (Magic Link / OTP), registration timestamp,
          and email confirmation timestamp.
        </li>
        <li>
          <strong>Profile Data:</strong> Display name (<code>display_name</code>, default
          “KlimaHeld”), optional profile picture (<code>avatar_url</code>), selected city (
          <code>city</code>), optional neighborhood (<code>neighborhood</code>) and postal code (
          <code>postal_code</code>), personal member code (<code>member_code</code>), and your
          selected app language (German/English).
        </li>
        <li>
          <strong>Legal Consent &amp; Acknowledgement Records:</strong> We store the timestamp and
          document version of your acceptance of our Terms of Use and acknowledgement of this
          Privacy Policy (<code>consent_events</code>, <code>gdpr_consent_at</code>).
        </li>
        <li>
          <strong>Two-Factor Authentication (Partner and Admin Accounts Only):</strong> Partner and
          admin accounts additionally require two-factor authentication via an authenticator app
          (TOTP).
        </li>
      </ul>

      <h3>4.2 Purpose and Legal Basis</h3>

      <ul>
        <li>
          Providing your user account and contractual app features:{" "}
          <strong>Art. 6(1)(b) GDPR</strong> (performance of a contract).
        </li>
        <li>
          Recording acceptance and acknowledgement of legal documents:{" "}
          <strong>Art. 6(1)(c) and (f) GDPR</strong> (accountability under Art. 5(2) GDPR and
          legitimate interest in proof of compliance).
        </li>
      </ul>

      <h3>4.3 System Emails</h3>

      <p>
        Registration, verification, Magic Link, and password-reset emails are sent via our
        authentication infrastructure (Supabase Auth together with its configured SMTP/email
        delivery provider acting as a processor under Art. 28 GDPR). Your email address is used
        solely to deliver these requested transactional messages. Where the email delivery provider
        processes data outside the EEA (e.g., in the USA), such processing is safeguarded under Art.
        44 et seq. GDPR (in particular EU Standard Contractual Clauses).
      </p>

      <h3>4.4 Retention Period</h3>

      <p>
        Your account and profile data are stored for as long as your account remains active and are
        removed when you delete your account (see Section 14).
      </p>

      <h2>5. Leaves, Purchases, Redemptions, and Photo/Receipt Proofs</h2>

      <h3>5.1 Leaves Account and Progress</h3>

      <p>
        We maintain a transaction ledger (<code>leaf_ledger</code>) recording credited and redeemed
        Leaves (timestamp, reason, partner, and amount), together with your action logs (
        <code>action_logs</code>, <code>action_submissions</code>), streaks, quests, achievements,
        and levels. Unused Leaves do not expire as long as your account exists.
      </p>

      <h3>5.2 Purchases and Redemptions at Partners (Checkout QR Code)</h3>

      <ul>
        <li>
          <strong>Purchases:</strong> When your personal member QR code (<code>member_code</code>)
          is scanned at a partner’s checkout, we store the partner, timestamp, receipt identifier,
          purchase amount, and sustainable-product share (<code>purchase_receipts</code>) to
          calculate your Leaves. Credits from purchases may be subject to a holding period of{" "}
          <strong>24 hours</strong> by default (<code>payback_hold_hours</code>) before they become
          redeemable.
        </li>
        <li>
          <strong>Redemptions:</strong> When you redeem Leaves for a reward at a partner, we store
          the partner, reward, timestamp, status, and Leaves amount (<code>redemptions</code>).
        </li>
      </ul>

      <h3>5.3 Photo and Receipt Proofs</h3>

      <p>
        For certain sustainable actions, you can upload a photo or receipt using your camera or
        photo library (storage bucket <code>proof-photos</code>, max. 5 MB, JPEG/PNG).
      </p>

      <ul>
        <li>
          <strong>Automatic Removal of Image Metadata (EXIF):</strong> Before upload, the app
          automatically strips embedded metadata from JPEG images, including EXIF data such as GPS
          coordinates, capture time, camera model, and comments. Only image orientation is
          preserved.
        </li>
        <li>
          <strong>Manual Review:</strong> Uploaded proofs are never auto-approved; they are reviewed
          manually by authorized reviewers (our team or the responsible partner) before Leaves are
          credited.
        </li>
      </ul>

      <h3>5.4 Purpose, Legal Basis, and Retention</h3>

      <ul>
        <li>
          <strong>Purpose:</strong> Crediting, verifying, and redeeming Leaves in accordance with
          our Terms of Use.
        </li>
        <li>
          <strong>Legal Basis:</strong> <strong>Art. 6(1)(b) GDPR</strong> (performance of a
          contract). Access to your camera or photo library occurs only when initiated by you and
          permitted by your operating system.
        </li>
        <li>
          <strong>Retention Period:</strong> Ledger, redemption, and action records are kept until
          your account is deleted (see Section 14). Uploaded proof photos and avatars are deleted
          upon account deletion. Where statutory retention obligations apply in individual cases
          (e.g., German commercial/tax retention rules for partner billing records), the affected
          records are deleted once the statutory period expires.
        </li>
      </ul>

      <h2>6. Camera, QR Scanning, and One-Time Location Check (Poster Mode)</h2>

      <h3>6.1 Camera Access</h3>

      <p>
        The camera is used solely when you actively open the QR scanner or take a proof photo. Live
        camera frames from the QR scanner are processed only transiently to read the code and are
        never stored.
      </p>

      <h3>6.2 One-Time Location Check for Poster QR Scans</h3>

      <p>
        Some partners display a KlimaKarma poster with a poster QR code. When you scan such a
        poster, the app checks once whether you are physically at the partner’s location:
      </p>

      <ul>
        <li>
          <strong>Foreground Only, No Background Tracking:</strong> Your location is requested only
          at the moment of scanning and only while the app is open. The app does{" "}
          <strong>not</strong> use background location (<code>ACCESS_BACKGROUND_LOCATION</code> is
          explicitly removed on Android; on iOS, only “While Using the App” is requested).
        </li>
        <li>
          <strong>Prior In-App Notice:</strong> Before the operating system permission dialog
          appears, the app explains the purpose in an in-app dialog. If you decline, no location is
          requested, and you can use the QR code at the checkout instead.
        </li>
        <li>
          <strong>Server-Side Verification Without Permanent Coordinate Storage:</strong> The app
          sends your current coordinates and accuracy once to our server, which compares them with
          the partner’s verified coordinates (distance and required accuracy of 75 meters or
          better). Detected mock-location apps are rejected.
        </li>
        <li>
          <strong>No Storage of Your Device Coordinates:</strong> Your device coordinates are{" "}
          <strong>not stored</strong> in our application tables. We store only the confirmed visit
          (partner, timestamp, credited Leaves) and, in case of unusual scans, a misuse signal
          without coordinates (see Section 7). General short-term server/gateway logs (IP address,
          see Section 3) remain unaffected.
        </li>
      </ul>

      <h3>6.3 Purpose, Legal Basis, and Revocation</h3>

      <ul>
        <li>
          <strong>Purpose:</strong> Confirming your visit at a partner for poster QR codes and
          preventing abuse.
        </li>
        <li>
          <strong>Legal Basis:</strong> <strong>Art. 6(1)(b) GDPR</strong> (performing the poster
          scan you initiated) and <strong>Art. 6(1)(f) GDPR</strong> (fraud prevention). For
          accessing device location information, we rely on{" "}
          <strong>Sec. 25(2) No. 2 German TDDDG</strong> (strictly necessary to provide the
          poster-scan feature you explicitly requested) and/or your operating system permission (
          <strong>Sec. 25(1) TDDDG</strong>).
        </li>
        <li>
          <strong>Revoking Access:</strong> Location access is voluntary and can be disabled at any
          time in your device settings:
          <ul>
            <li>
              <em>iOS:</em> Settings &gt; Privacy &amp; Security &gt; Location Services &gt;
              KlimaKarma
            </li>
            <li>
              <em>Android:</em> Settings &gt; Apps &gt; KlimaKarma &gt; Permissions &gt; Location
            </li>
          </ul>
          <p>
            Without location access, only poster QR codes cannot be used; all other features,
            including the QR code at the checkout, remain fully available.
          </p>
        </li>
      </ul>

      <h2>7. Fraud Prevention, Abuse Signals, and Retention Periods</h2>

      <h3>7.1 Data Processed</h3>

      <p>
        To protect the Leaves program, participating partners, and honest users from abuse, we
        evaluate technical anomalies on our servers and record fraud signals (
        <code>kk_private.fraud_signals</code>, e.g., exceeding daily, weekly, or partner limits,
        replayed or invalid QR tokens, self-crediting by partner staff, unusual scan bursts, or
        location mismatches on poster scans) as well as short-lived QR token replay records (
        <code>kk_private.qr_token_uses</code>).
      </p>

      <h3>7.2 Purpose and Legal Basis</h3>

      <ul>
        <li>
          <strong>Purpose:</strong> Preventing manipulation, duplicate redemptions, and misuse of
          the rewards program.
        </li>
        <li>
          <strong>Legal Basis:</strong> <strong>Art. 6(1)(f) GDPR</strong> (legitimate interest in
          fraud prevention, cf. Recital 47 GDPR). You may object to this processing at any time on
          grounds relating to your particular situation pursuant to Art. 21 GDPR.
        </li>
      </ul>

      <h3>7.3 Retention Period (3 Months / 90 Days)</h3>

      <ul>
        <li>
          <strong>
            Fraud Signals (<code>fraud_signals</code>):
          </strong>{" "}
          Retained for <strong>3 months (90 days)</strong> from creation and deleted thereafter.
        </li>
        <li>
          <strong>
            QR Token Replay Protection (<code>qr_token_uses</code>):
          </strong>{" "}
          Retained only briefly to prevent token replay; deleted after token expiration plus a
          24-hour safety margin.
        </li>
        <li>
          <strong>Account Deletion:</strong> When you delete your account, fraud signals and visit
          records linked to your profile are deleted along with your account (see Section 14).
        </li>
      </ul>

      <h3>7.4 Automated Rejections and Human Review</h3>

      <p>
        Credits may be automatically rejected or held if technical requirements are not met (e.g.,
        location accuracy worse than 75 m, detected mock location, reached daily/weekly limits, or
        an invalid/reused QR code). If you believe a rejection was incorrect, contact{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>{" "}
        and a team member will review your case manually.
      </p>

      <h2>8. Leaderboards and Community Challenges</h2>

      <ul>
        <li>
          <strong>Leaderboard (Voluntary Opt-In):</strong> Participation in public leaderboards is
          voluntary and turned off by default (<code>leaderboard_opt_in</code>). Only if you
          actively opt in and choose a leaderboard alias (<code>leaderboard_name</code>) will other
          users see your chosen alias, rank, score, and current streak. Your email address and
          profile photo are never shown on the leaderboard. You can withdraw your opt-in at any time
          in the app settings.
        </li>
        <li>
          <strong>Social Challenges:</strong> If you actively join a challenge, we store your
          participation and review status to credit your Leaves.
        </li>
        <li>
          <strong>Legal Basis:</strong> <strong>Art. 6(1)(b) GDPR</strong> (providing the feature
          you actively use) and <strong>Art. 6(1)(a) GDPR</strong> (voluntary leaderboard
          visibility).
        </li>
      </ul>

      <h2>9. Notifications (Local Reminders and OneSignal Push)</h2>

      <h3>9.1 Local Reminders</h3>

      <p>
        You can enable local reminders in the app (e.g., daily streak reminders). These are
        scheduled directly on your device by the operating system without transmitting data to third
        parties.
      </p>

      <h3>9.2 Push Notifications (OneSignal, Optional)</h3>

      <p>
        Push notifications via OneSignal are planned for V1. If you turn on push notifications and
        grant permission in your operating system, we use <strong>OneSignal</strong> (OneSignal,
        Inc., 2850 S Delaware St, Suite 201, San Mateo, CA 94403, USA) as a processor under Art. 28
        GDPR.
      </p>

      <ul>
        <li>
          <strong>Data Processed:</strong> Device push token, your pseudonymous KlimaKarma user ID
          (linked via <code>OneSignal.login</code>), and your selected app language. The user ID is
          linked with OneSignal only after you have granted push permission in your operating
          system. Technical delivery is routed via Apple Push Notification Service (APNs) or
          Firebase Cloud Messaging (FCM). When you sign out, <code>OneSignal.logout()</code> removes
          the link only on the device you sign out of.
        </li>
        <li>
          <strong>Deletion when your account is deleted:</strong> When you delete your account in
          the app, our server deletes the user record held at OneSignal on the server side, using
          your pseudonymous user ID (<code>external_id</code>). This happens in the account-deletion
          function (<code>delete-account</code>) before your sign-in account is deleted. An error at
          OneSignal does not stop your account from being deleted.
        </li>
        <li>
          <strong>Follow-up if OneSignal deletion fails:</strong> Only if this server-side deletion
          fails or OneSignal is not fully configured on the server do we temporarily store your
          pseudonymous user ID in a follow-up table (
          <code>kk_private.onesignal_deletion_retry</code>). It holds the user ID, the time of the
          failed attempt, the number of attempts, the time of the last attempt and the last status.
          No email address, push token or profile data is stored there. The entry is deleted as soon
          as a later deletion attempt succeeds, and after <strong>7 days</strong> at the latest. If
          deletion at OneSignal succeeds immediately, no entry is created.
        </li>
        <li>
          <strong>International Transfers:</strong> USA, safeguarded by EU Standard Contractual
          Clauses (Art. 46(2)(c) GDPR) or the EU-US Data Privacy Framework, where applicable.
        </li>
        <li>
          <strong>Legal Basis &amp; Withdrawal:</strong> Consent under{" "}
          <strong>Art. 6(1)(a) GDPR</strong> and <strong>Sec. 25(1) TDDDG</strong>. You can disable
          push notifications at any time in the app or your device’s system settings.
        </li>
      </ul>

      <h2>10. Voluntary Crash and Performance Reports (Sentry)</h2>

      <p>
        By default, the app sends <strong>no</strong> crash or performance reports. Only if you
        actively enable “Send crash reports” in the app’s privacy settings (and crash reporting is
        configured in that build) does the app send technical error and performance data to{" "}
        <strong>Sentry</strong> (Functional Software, Inc., 45 Fremont Street, 8th Floor, San
        Francisco, CA 94105, USA) as a processor under Art. 28 GDPR.
      </p>

      <ul>
        <li>
          <strong>Data Minimization and Scrubbing:</strong> <code>sendDefaultPii</code> is disabled.
          Before transmission, a client-side filter (<code>beforeSend</code> /{" "}
          <code>beforeBreadcrumb</code>) removes email addresses, JWTs, access tokens, passwords,
          UUIDs, and URL query strings/fragments. Your name, email address, and device location are
          not transmitted.
        </li>
        <li>
          <strong>International Transfers:</strong> Where data is transferred to the USA, this is
          safeguarded under Art. 44 et seq. GDPR (EU-US Data Privacy Framework or EU Standard
          Contractual Clauses).
        </li>
        <li>
          <strong>Legal Basis &amp; Withdrawal:</strong> Consent under{" "}
          <strong>Art. 6(1)(a) GDPR</strong> and <strong>Sec. 25(1) TDDDG</strong>. You can withdraw
          consent at any time under <em>Profile &gt; Privacy</em>, which immediately stops the
          Sentry SDK.
        </li>
        <li>
          <strong>Retention Period:</strong> Technical crash reports are automatically deleted in
          accordance with the provider’s retention schedule (maximum 3 months / 90 days).
        </li>
      </ul>

      <h2>11. Map View (CARTO)</h2>

      <p>
        The partner map in the app uses <code>flutter_map</code> and loads map tiles from{" "}
        <strong>CARTO</strong> (<code>basemaps.cartocdn.com</code>, CARTO / CartoDB Inc.).
      </p>

      <ul>
        <li>
          <strong>Data Processed:</strong> When map tiles are requested, your IP address and the app
          user agent (<code>de.klimakarma.app</code>) are technically transmitted to CARTO’s
          servers/CDN. Your GPS device location is <strong>not</strong> sent to CARTO.
        </li>
        <li>
          <strong>Fonts:</strong> All fonts used by the app (Noto Sans, Noto Emoji) are bundled
          locally inside the app; no external font servers (such as Google Fonts) are contacted.
        </li>
        <li>
          <strong>Purpose and Legal Basis:</strong> Displaying the interactive partner map for your
          selected city based on <strong>Art. 6(1)(f) GDPR</strong> (legitimate interest in a
          functional, reliable map view).
        </li>
      </ul>

      <h2>12. Local Storage on Your Device</h2>

      <p>
        The app stores local preferences (such as selected language, notification preferences, and
        crash-report opt-in status), your authentication session, and offline-queued actions locally
        on your device (<code>SharedPreferences</code> and — starting with integration state PR #29
        — encrypted local storage via <code>flutter_secure_storage</code> for session data). This is
        strictly necessary to provide the app you requested (<strong>Sec. 25(2) No. 2 TDDDG</strong>
        ).
      </p>

      <h2>13. Data Recipients</h2>

      <p>
        We do not sell your personal data or share it with third parties for advertising. Data
        recipients are strictly limited to:
      </p>

      <ol className="list-decimal space-y-1 pl-5 [&_li]:ml-0 [&_li]:list-decimal">
        <li>
          <strong>Supabase Pte. Ltd. (Singapore) / Supabase, Inc. (USA)</strong> (hosting, database,
          authentication, storage, Edge Functions — Frankfurt am Main, EU data region; third-country
          safeguards via EU Standard Contractual Clauses + TIA) as processor.
        </li>
        <li>
          <strong>Email/SMTP Delivery Provider</strong> for transactional sign-in and verification
          emails as processor.
        </li>
        <li>
          <strong>OneSignal, Inc. (USA)</strong> for optional push notifications (only when enabled
          and consented), delivered via Apple (APNs) / Google (FCM).
        </li>
        <li>
          <strong>Functional Software, Inc. / Sentry (USA)</strong> for voluntary, pseudonymized
          crash reports (only with explicit opt-in).
        </li>
        <li>
          <strong>CARTO</strong> when loading map tiles in the map view (technical transmission of
          IP address).
        </li>
        <li>
          <strong>Participating Partners</strong> receive aggregated statistics; in-store scans and
          redemptions are recorded for the respective partner transaction.
        </li>
        <li>
          <strong>Public Authorities and Courts</strong>, where we are legally required to disclose
          data (Art. 6(1)(c) GDPR).
        </li>
      </ol>

      <h2>14. Data Export and Account Deletion in the App</h2>

      <h3>14.1 Data Export (Art. 15 and Art. 20 GDPR)</h3>

      <p>
        Under <strong>Profile &gt; Export my data (JSON)</strong>, you can download a
        machine-readable file containing your stored account data at any time. With the launch
        integration state (PR #29 incl. Package 2 migration), the export covers 30 data sections,
        including your auth and profile data, Leaves ledger, actions, visits, redemptions, quests,
        achievements, uploaded file metadata, consent records, notification preferences, purchase
        receipts, leaderboard snapshots, QR token uses, and any fraud signals recorded for your
        account (<code>fraud_signals</code>: kind, day, hits, flagged). For any broader access
        request under Art. 15 GDPR, please contact{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        .
      </p>

      <h3>14.2 Account Deletion (Art. 17 GDPR)</h3>

      <p>
        You can permanently delete your account at any time directly in the app under{" "}
        <strong>Profile &gt; Delete account</strong> (after re-authenticating within the last 15
        minutes and confirming with “DELETE”). This deletes:
      </p>

      <ul>
        <li>
          your authentication account, profile, and all linked application tables (including
          actions, visits, Leaves ledger, redemptions, quests, preferences, and linked fraud
          signals), and
        </li>
        <li>
          all files you uploaded (proof photos in the <code>proof-photos</code> bucket and profile
          picture in the <code>avatars</code> bucket).
        </li>
      </ul>

      <p>
        Where a purely pseudonymous technical deletion proof (hashed identifier without email
        address or profile data) is stored to document compliance with your deletion request under
        Art. 5(2) GDPR, it cannot be linked back to you without an internal key. Alternatively, you
        may request account deletion outside the app by emailing{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        . An account deletion requested by email is carried out within{" "}
        <strong>14 days</strong>.
      </p>

      <h2>15. Your Rights</h2>

      <p>Under the GDPR, you have the following rights:</p>

      <ul>
        <li>
          <strong>Access</strong> (Art. 15 GDPR)
        </li>
        <li>
          <strong>Rectification</strong> of inaccurate data (Art. 16 GDPR)
        </li>
        <li>
          <strong>Erasure</strong> (Art. 17 GDPR)
        </li>
        <li>
          <strong>Restriction of processing</strong> (Art. 18 GDPR)
        </li>
        <li>
          <strong>Data portability</strong> (Art. 20 GDPR)
        </li>
        <li>
          <strong>Withdrawal of consent</strong> at any time with effect for the future (Art. 7(3)
          GDPR)
        </li>
        <li>
          <strong>Right to object (Art. 21 GDPR):</strong> You may object at any time, on grounds
          relating to your particular situation, to processing based on our legitimate interests
          under Art. 6(1)(f) GDPR (such as fraud prevention or map tile loading).
        </li>
      </ul>

      <p>
        To exercise your rights, simply email us at{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        .
      </p>

      <h2>16. Right to Lodge a Complaint</h2>

      <p>
        You have the right to lodge a complaint with a data protection supervisory authority (Art.
        77 GDPR). The supervisory authority competent for our registered office in Düsseldorf is:
      </p>

      <p>
        <strong>
          Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)
        </strong>
        <br />
        Kavalleriestraße 2–4
        <br />
        40213 Düsseldorf, Germany
        <br />
        Website:{" "}
        <a href="https://www.ldi.nrw.de" rel="noopener noreferrer">
          https://www.ldi.nrw.de
        </a>
      </p>

      <h2>17. Obligation to Provide Data</h2>

      <p>
        Providing a valid email address is required to create and use an account; without it, the
        app cannot be used. Granting access to location, camera, photo library, push notifications,
        leaderboard visibility, and crash reports is voluntary. If you decline, only the respective
        individual features will not be available.
      </p>

      <h2>18. Changes to This Privacy Policy</h2>

      <p>
        We update this Privacy Policy whenever app features, service providers, or legal
        requirements change. We will notify you of material changes in the app and make the current
        version available at any time under <em>Profile &gt; Privacy</em>.
      </p>

      <p>
        <strong>Legal version:</strong> 2026-12-23
      </p>
    </>
  );
}
