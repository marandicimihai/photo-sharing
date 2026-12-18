import { Contact, InfoPage } from "../site-info";

export const metadata = {
  title: "Privacy policy | Flashbacks",
  description: "How Flashbacks uses photos, location and proximity, what friends can see and how to delete your data.",
  alternates: { canonical: "https://good-ones.vercel.app/privacy" },
};

export default function Privacy() {
  return <InfoPage title="Privacy policy" lead="Flashbacks suggests photos from time you spend with friends. You choose what to send and who receives it.">
    <small>Updated 18 December 2026 · iPhone app and website</small>
    <section>
      <h2>Your account and what others see</h2>
      <p>We use your email, account ID and sign-in information to authenticate you. Google sign-in can provide your name and profile image. We store your username, display name, profile details, friend requests, friendships and blocks.</p>
      <p>Other signed-in members can discover your profile, including your name, username and avatar, before becoming friends. Opening a profile alone does not grant access to a shared gallery.</p>
    </section>
    <section>
      <h2>How we find time together</h2>
      <p>With permission, Flashbacks uses Bluetooth identifiers, timestamps and location, including precise location when enabled, to match nearby friends. Detection can run in the background. Devices send observations to our servers for comparison. A match can reveal that you were together and when.</p>
      <p>Live location records expire for matching after 15 minutes or sooner. A device that was offline can submit observations up to 24 hours old for a short comparison window. Expiry marks records for cleanup. A resulting hangout may remain in your history.</p>
      <p>Change detection in Settings → Find moments or revoke access in iPhone Settings. Pausing location matching with one friend leaves Bluetooth, other matches and earlier hangouts unchanged.</p>
    </section>
    <section>
      <h2>Photos and videos</h2>
      <p>The app checks accessible media and capture times on your phone to suggest items. Library access alone does not upload your entire camera roll. On-device checks for sensitive content can make mistakes. Review every selection before sending.</p>
      <p>We process selected files, previews, file identifiers, recipients and transfer status to deliver media and avoid duplicates. Originals can contain the time and GPS coordinates of the shot, even when detection is off. Recipients can save copies outside Flashbacks.</p>
    </section>
    <section>
      <h2>Services and notifications</h2>
      <p>Supabase provides account, database and file storage services. Google processes Google sign-in when used. Apple handles app distribution and can process device tokens and alerts when push notifications are enabled. The app also schedules reminders locally. You can turn notifications off in iPhone Settings.</p>
      <p>This site uses Vercel for hosting and Web Analytics to measure visits, referral sources, pages and device types. The interactive demo uses sample photos. It does not need access to your library.</p>
    </section>
    <section>
      <h2>Optional beta diagnostics</h2>
      <p>In the beta app, you can start a support session that shares your account identity, current screen name, app and operating system versions, permission statuses, detection status, pending transfer count and error category with the test team. Sessions stop when you leave the app, stop sharing or after 15 minutes. This feature does not share your photos or coordinates.</p>
    </section>
    <section>
      <h2>Retention and deletion</h2>
      <p>We keep account and relationship data to operate your account. Transfers can remain available until removal or expiry. Turning on seven-day expiry applies to new transfers. Expiry or account deletion cannot erase copies someone saved to their own library.</p>
      <p>Reports can include the reporter, reported account or file, reason and time. Safety records may remain after account deletion with deleted account references removed. Contact us for questions about specific records or backup retention.</p>
      <p><a href="/support#delete">Delete your account</a> in the app. To request access, correction or removal of your information, contact the Flashbacks team. We may need to verify account ownership.</p>
      <p><Contact /></p>
    </section>
  </InfoPage>;
}
