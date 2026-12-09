import BrandLogo from "./brand-logo";

export default function BetaSection() {
  const inviteUrl = "https://testflight.apple.com/join/3abJU27q";

  return (
    <section className="shell beta-section" id="beta" aria-labelledby="beta-title">
      <div className="beta-heading">
        <p className="section-tag">For the curious</p>
        <h2 id="beta-title">Help shape<br />Flashbacks.</h2>
      </div>
      <div className="beta-content">
        <div className="beta-app"><BrandLogo /><span>Flashbacks beta<small>Testing through TestFlight</small></span></div>
        <p>Try an early version of the app and tell us what feels useful, what’s confusing, and what needs work.</p>
        <a className="button" href={inviteUrl}>Join beta testing <span aria-hidden="true">↗</span></a>
        <p className="beta-note">You’ll need Apple’s TestFlight app. This is a work in progress; the concept shown above may differ from the current beta.</p>
      </div>
    </section>
  );
}
