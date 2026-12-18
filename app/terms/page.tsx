import { Contact, InfoPage } from "../site-info";

export const metadata = {
  title: "Terms of Use | Flashbacks",
  description: "Terms for using Flashbacks and sharing photos and videos safely.",
  alternates: { canonical: "https://good-ones.vercel.app/terms" },
};

export default function Terms() {
  return <InfoPage title="Terms of Use" lead="Flashbacks helps you share memories with people you know. These terms apply to your use of the service.">
    <small>Updated 18 December 2026</small>
    <section>
      <h2>Your account</h2>
      <p>Use a valid account and keep your sign-in details secure. You must be legally able to use the service in your country. Where required by law, obtain consent from a parent or guardian. Do not impersonate others or access someone else's account.</p>
    </section>
    <section>
      <h2>Your memories</h2>
      <p>You retain your rights to your photos and videos. By sending media, you authorize Flashbacks to process, store and deliver it to your selected recipients to provide the service. Only share media you have the right and consent to share. Recipients may save copies to their devices, including any location metadata included in the file.</p>
    </section>
    <section>
      <h2>Community rules</h2>
      <p>Do not use Flashbacks to harass, threaten, stalk, exploit or impersonate anyone. Pornographic material, child sexual abuse or exploitation, non-consensual intimate images, private identity documents, illegal material and content that violates others' intellectual property or privacy are prohibited. Do not misuse proximity detection, bypass safeguards or interfere with the service.</p>
      <p>Use the in-app report and block controls, or contact us through <a href="/support#safety">Support</a>. Flashbacks may restrict access to or remove prohibited content and suspend or terminate accounts that violate these rules. Automated checks can miss content.</p>
    </section>
    <section>
      <h2>Permissions and availability</h2>
      <p>Bluetooth, location and photo access can be managed in the app and in device settings. Detection is optional and may miss encounters. Delivery depends on device access, connectivity and the availability of the service. The app is not a safety or location-tracking service.</p>
    </section>
    <section>
      <h2>Privacy and ending your account</h2>
      <p>Read our <a href="/privacy">Privacy policy</a> for information about data use, retention and your choices. You can <a href="/support#delete">delete your account</a> at any time from Settings. Copies saved by other recipients remain on their devices.</p>
    </section>
    <section>
      <h2>iPhone app license and contact</h2>
      <p>Apple's <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard Licensed Application End User License Agreement</a> applies to the App Store app license, unless a custom license is specified on the App Store. These service terms apply alongside that license and do not limit your statutory rights.</p>
      <p>Questions about these terms or a safety issue? Contact the Flashbacks team at <Contact />.</p>
    </section>
  </InfoPage>;
}
