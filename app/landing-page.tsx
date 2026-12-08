import Image from "next/image";
import WaitlistForm from "./waitlist-form";
import SharingPreview from "./sharing-preview";

const hangout = "Friday dinner";
const date = "Dec 4";
const picks = [
  { photo: "toast", selected: true },
  { photo: "pour", selected: false },
  { photo: "friends", selected: true },
];
const selectedCount = picks.filter(({ selected }) => selected).length;

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Flashbacks home">
      <span className="brand-icon" aria-hidden="true">✳</span>
      Flashbacks<span className="brand-dot">.</span>
    </a>
  );
}

function HangoutTitle() {
  return (
    <div className="album-title">
      <strong>{hangout}</strong>
      <time dateTime="2026-12-04">{date}</time>
    </div>
  );
}

function HangoutNotification() {
  return (
    <div className="hangout-notification">
      <span className="brand-icon" aria-hidden="true">✳</span>
      <div>
        <strong>Flashbacks · Photos to share</strong>
        <p>{hangout} · {date}</p>
        <p>{picks.length} suggestions from your camera roll</p>
      </div>
    </div>
  );
}

function SelectionTray() {
  return (
    <div className="selection">
      <div className="selection-heading">
        <strong>Suggested photos</strong>
        <span>{selectedCount} selected</span>
      </div>
      <div className="thumbnails" aria-hidden="true">
        {picks.map(({ photo, selected }) => (
          <div className={selected ? "selected" : undefined} key={photo}>
            <Image src={`/photos/${photo}.webp`} alt="" fill sizes="140px" />
            {selected && <span>✓</span>}
          </div>
        ))}
      </div>
      <div className="selection-footer">
        <p className="album-audience"><strong>Share with</strong> Maya and Leo</p>
        <span className="preview-action">Send {selectedCount} photos</span>
      </div>
    </div>
  );
}

export default function LandingPage({ source }: { source?: string }) {
  return (
    <>
      <header className="shell site-header">
        <Brand />
        <a className="header-link" href="#how">How it would work</a>
      </header>
      <main>
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">In development</p>
            <h1 id="hero-title">See which photos to share after a hangout.</h1>
            <p className="intro">
              The idea: suggest photos from your camera roll to share with the
              friends you spent time with.
            </p>
            <p className="mechanism">Planned Bluetooth and location detection would help identify the hangout. The app is in development; the preview shows a proposed flow.</p>
            <div id="waitlist" tabIndex={-1}>
              <WaitlistForm source={source} />
            </div>
          </div>
          <figure className="hero-visual">
            <figcaption className="preview-caption">
              <span>Concept preview</span>
              <span>Friday dinner</span>
            </figcaption>
            <div className="album-preview">
              <HangoutNotification />
              <SharingPreview />
              <div className="gallery-receipt">
                <span aria-hidden="true">✓</span>
                <div>
                  <strong>Planned albums with friends</strong>
                  <p>Maya · Leo</p>
                </div>
              </div>
            </div>
          </figure>
        </section>
        <section className="flow" id="how" aria-labelledby="flow-title">
          <div className="shell">
            <h2 id="flow-title">The planned flow</h2>
            <ol className="steps" role="list">
              <li>
                <div className="step-art hangout">
                  <div className="mock">
                    <HangoutNotification />
                  </div>
                </div>
                <h3><span>1.</span> Get photo suggestions</h3>
                <p className="step-copy">
                  The plan is to use Bluetooth and location to identify a hangout
                  with connected friends and suggest photos taken around that time.
                </p>
              </li>
              <li>
                <div className="step-art picks">
                  <div className="mock">
                    <HangoutTitle />
                    <SelectionTray />
                  </div>
                </div>
                <h3><span>2.</span> Review photos and recipients</h3>
                <p className="step-copy">
                  The proposed flow lets you remove suggestions, choose recipients
                  and review before sending. Try it in the preview above.
                  These controls are a proposal, not final sharing rules.
                </p>
              </li>
              <li>
                <div className="step-art shared">
                  <div className="mock">
                    <strong>Planned albums with friends</strong>
                    <div className="gallery-photos">
                      <figure>
                        <div className="gallery-photo">
                          <Image src="/photos/dinner.webp" alt="Friends around the dinner table" fill sizes="120px" />
                        </div>
                        <figcaption>Maya</figcaption>
                      </figure>
                      <figure>
                        <div className="gallery-photo">
                          <Image src="/photos/pour.webp" alt="A drink being poured at dinner" fill sizes="120px" />
                        </div>
                        <figcaption>Leo</figcaption>
                      </figure>
                    </div>
                  </div>
                </div>
                <h3><span>3.</span> Find photos by friend</h3>
                <p className="step-copy">
                  We’re planning a separate album for each friend. We’re also
                  considering group albums for the photos from a single hangout.
                </p>
              </li>
            </ol>
          </div>
        </section>
        <section className="shell questions" aria-labelledby="questions-title">
          <h2 id="questions-title">Who can join and what gets shared?</h2>
          <dl>
            <div>
              <dt>Do my friends need Flashbacks?</dt>
              <dd>
                For automatic hangout detection, everyone taking part would need
                Flashbacks and would need to connect with each other in the app.
                We’re still working out how friends without the app could
                receive photos and how to add someone if detection misses them.
              </dd>
            </div>
            <div>
              <dt>Who sees my photos?</dt>
              <dd>
                The preview proposes that the sender chooses photos and named
                recipients, then confirms. That proposal still needs testing.
                Approval by people pictured, recipients’ access and removal
                after sending are not decided yet.
              </dd>
            </div>
            <div>
              <dt>What does nearby detection use?</dt>
              <dd>
                We plan to request Bluetooth and location permissions for
                proximity detection. What proximity data is collected, how it
                is stored and how often detection runs still need to be defined
                and tested. We’re exploring a manual invite when detection
                misses someone; reliability and battery use are unverified.
              </dd>
            </div>
            <div>
              <dt>Will photos keep their original quality? Can I delete them?</dt>
              <dd>Transfer quality is still being evaluated. Deleting your own
                copy and removing someone else’s access are different actions;
                post-send controls and their limits are not decided yet.</dd>
            </div>
          </dl>
          <a className="button bottom-cta" href="#waitlist">Notify me at launch</a>
        </section>
      </main>
      <footer className="shell site-footer">
        <Brand />
        <span>© 2026 Flashbacks</span>
      </footer>
    </>
  );
}
