import Image from "next/image";
import WaitlistForm from "./waitlist-form";

const album = "Friday dinner";
const date = "Dec 4";
const audience = "You, Maya, Leo and Sam";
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

function AlbumTitle() {
  return (
    <div className="album-title">
      <strong>{album}</strong>
      <time dateTime="2026-12-04">{date}</time>
    </div>
  );
}

function AlbumAudience() {
  return <p className="album-audience"><strong>Visible to</strong> {audience}</p>;
}

function HangoutNotification() {
  return (
    <div className="hangout-notification">
      <span className="brand-icon" aria-hidden="true">✳</span>
      <div>
        <strong>Flashbacks · Hangout detected</strong>
        <p>{album} · {date}</p>
        <p>{selectedCount} suggested photos to review</p>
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
        <AlbumAudience />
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
            <h1 id="hero-title">The good photos are on your friends’ phones.</h1>
            <p className="intro">
              We’re building Flashbacks to use Bluetooth to detect hangouts
              with friends and suggest photos to share. Tap the notification,
              review your picks, and send. Photos your friends send land in
              your phone’s gallery automatically.
            </p>
            <div id="waitlist" tabIndex={-1}>
              <WaitlistForm source={source} />
            </div>
          </div>
          <figure className="hero-visual">
            <figcaption className="preview-caption">
              <span>Concept preview</span>
              <span>Bluetooth hangout detection</span>
            </figcaption>
            <div className="album-preview">
              <HangoutNotification />
              <SelectionTray />
              <div className="gallery-receipt">
                <span aria-hidden="true">✓</span>
                <div>
                  <strong>Saved to your phone’s gallery</strong>
                  <p>2 photos from Maya and Leo</p>
                </div>
              </div>
            </div>
          </figure>
        </section>
        <section className="flow" id="how" aria-labelledby="flow-title">
          <div className="shell">
            <h2 id="flow-title">From hangout to your gallery</h2>
            <ol className="steps" role="list">
              <li>
                <div className="step-art hangout">
                  <div className="mock">
                    <HangoutNotification />
                  </div>
                </div>
                <h3><span>1.</span> Get a hangout notification</h3>
                <p className="step-copy">
                  Bluetooth helps Flashbacks recognize when you’re with friends
                  from the app. It would suggest the hangout and photos you took
                  around that time, then send a notification when they’re ready to review.
                </p>
              </li>
              <li>
                <div className="step-art picks">
                  <div className="mock">
                    <AlbumTitle />
                    <SelectionTray />
                  </div>
                </div>
                <h3><span>2.</span> Review your picks and send</h3>
                <p className="step-copy">
                  Tap the notification to see the suggested photos and who will
                  receive them. Change the selection if you want, then tap Send
                  to share your picks with the hangout group.
                </p>
              </li>
              <li>
                <div className="step-art shared">
                  <div className="mock">
                    <AlbumTitle />
                    <div className="gallery-photos">
                      <figure>
                        <div className="gallery-photo">
                          <Image src="/photos/dinner.webp" alt="Friends around the dinner table" fill sizes="120px" />
                        </div>
                        <figcaption>From Maya</figcaption>
                      </figure>
                      <figure>
                        <div className="gallery-photo">
                          <Image src="/photos/pour.webp" alt="A drink being poured at dinner" fill sizes="120px" />
                        </div>
                        <figcaption>From Leo</figcaption>
                      </figure>
                    </div>
                    <p className="gallery-status">✓ Saved to your phone’s gallery</p>
                  </div>
                </div>
                <h3><span>3.</span> Find their photos in your gallery</h3>
                <p className="step-copy">
                  When Maya and Leo send their picks, even the next morning,
                  Flashbacks would save them to your phone’s gallery automatically.
                  There’s no download button to tap.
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
                We’re exploring both receiving an album without installing the app
                and inviting someone manually if detection misses them.
              </dd>
            </div>
            <div>
              <dt>Who sees my photos?</dt>
              <dd>
                The friends listed in the hangout album would see the photos
                you send. Each friend reviews their own suggested photos before sending. We’re still working out whether and how people in a
                photo could approve its sharing.
              </dd>
            </div>
            <div>
              <dt>What does nearby detection use?</dt>
              <dd>
                The pilot uses Bluetooth to detect nearby friends and location to
                help when Bluetooth misses a meetup. Those signals depend on
                permissions you grant on your phone. We’re still working out what
                stays on your phone and what would be sent to our service for
                group albums.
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
