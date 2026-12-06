import Image from "next/image";
import WaitlistForm from "./waitlist-form";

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
              Flashbacks uses Bluetooth and location to recognize when you’ve
              been with friends. It suggests which photos from your camera roll
              to send them.
            </p>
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
              <SelectionTray />
              <div className="gallery-receipt">
                <span aria-hidden="true">✓</span>
                <div>
                  <strong>Albums with friends</strong>
                  <p>Maya · Leo</p>
                </div>
              </div>
            </div>
          </figure>
        </section>
        <section className="flow" id="how" aria-labelledby="flow-title">
          <div className="shell">
            <h2 id="flow-title">How photo suggestions work</h2>
            <ol className="steps" role="list">
              <li>
                <div className="step-art hangout">
                  <div className="mock">
                    <HangoutNotification />
                  </div>
                </div>
                <h3><span>1.</span> Get photo suggestions</h3>
                <p className="step-copy">
                  Flashbacks uses Bluetooth and location to recognize when
                  you’ve been with friends. It suggests photos you took around
                  that time.
                </p>
              </li>
              <li>
                <div className="step-art picks">
                  <div className="mock">
                    <HangoutTitle />
                    <SelectionTray />
                  </div>
                </div>
                <h3><span>2.</span> See who to share with</h3>
                <p className="step-copy">
                  Open the suggestions to see the photos and the friends you
                  could send them to. We’re exploring sending over the internet
                  or through AirDrop when you’re nearby.
                </p>
              </li>
              <li>
                <div className="step-art shared">
                  <div className="mock">
                    <strong>Albums with friends</strong>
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
                  Flashbacks keeps a separate album for each friend. We’re also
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
                We’re still working out how you confirm suggested photos,
                who can see them, and what you can do after sending them.
              </dd>
            </div>
            <div>
              <dt>What does nearby detection use?</dt>
              <dd>
                Flashbacks uses Bluetooth and location with the permissions
                you grant. Location can help detect when you’re near a friend
                if Bluetooth is off. We’re still working out how often
                Flashbacks would check proximity with our server.
              </dd>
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
