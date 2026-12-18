import { Contact, InfoPage } from "../site-info";

export const metadata = {
  title: "Support | Flashbacks",
  description: "Get help with sign-in, photo sharing, privacy controls, safety reports and account deletion.",
  alternates: { canonical: "https://good-ones.vercel.app/support" },
};

export default function Support() {
  return <InfoPage title="Flashbacks support" lead="Get help with the iPhone app.">
    <section className="contact-panel">
      <h2>Contact the team</h2>
      <p><Contact /></p>
      <p>Include your iOS version, app version or TestFlight build number and what happened. Leave out passwords, sign-in codes, private photos and identity documents.</p>
    </section>
    <section>
      <h2>Can’t sign in?</h2>
      <p>Use the same sign-in method and email you used when joining. Check spam and use the most recent email code. If a link opens an error page, tell us the error text without forwarding the link.</p>
    </section>
    <section>
      <h2>Missing a hangout?</h2>
      <p>Check that both people accepted the friend request. Open your profile → Settings → Find moments. Check Bluetooth and Location access on both iPhones. Background detection can miss encounters.</p>
      <p>To share right away, tap Choose photos on Today. Select items, tap Next, then review the recipients before sending.</p>
    </section>
    <section>
      <h2>Can’t see or save a photo?</h2>
      <p>Open Settings → Photos inside Flashbacks and check which items the app can access. If you use limited access, add the missing items. For incoming files, check your connection, available storage and whether the transfer has expired.</p>
      <p>To change reminders, open your profile → Settings → Notifications. Check iPhone notification permissions and Focus settings if alerts are silent.</p>
    </section>
    <section id="safety">
      <h2>Report or block someone</h2>
      <p>Share only media you have permission to share. Harassment, threats, impersonation, exploitation, sexual abuse material and sharing private images or documents without consent are prohibited.</p>
      <p>In Friends, tap the menu beside a name and choose Report profile or Block. To report received media, open it and tap the flag. For help, contact us with the username and approximate time. Please don’t forward the media.</p>
    </section>
    <section id="delete">
      <h2>Delete your account</h2>
      <ol>
        <li>Open your profile and tap Settings.</li>
        <li>Choose Account &amp; privacy → Delete account.</li>
        <li>Review the warning and confirm Delete account.</li>
      </ol>
      <p>This permanently removes your profile, friendships and access to transfers. Photos saved to a device remain there. Removing the app alone leaves the account active. If you cannot sign in, contact us from your account email.</p>
      <p><a href="/privacy">Read the privacy policy</a></p>
    </section>
  </InfoPage>;
}
