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

function SelectionTray() {
  return (
    <div className="selection">
      <div className="selection-heading">
        <strong>Your camera roll</strong>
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
        <span className="preview-action">Add {selectedCount} photos</span>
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
              We’re building one shared album for each hangout. Everyone picks
              which of their photos to add, even after they get home.
            </p>
            <div id="waitlist" tabIndex={-1}>
              <WaitlistForm source={source} />
            </div>
          </div>
          <figure className="hero-visual">
            <figcaption className="preview-caption">
              <span>Concept preview</span>
              <span>Shared album</span>
            </figcaption>
            <div className="album-preview">
              <AlbumTitle />
              <AlbumAudience />
              <div className="album-photos">
                <figure>
                  <div className="album-photo">
                    <Image src="/photos/dinner.webp" alt="Friends around the dinner table" fill sizes="(max-width: 800px) 55vw, 350px" loading="eager" />
                  </div>
                  <figcaption>Maya’s photo</figcaption>
                </figure>
                <figure>
                  <div className="album-photo">
                    <Image src="/photos/pour.webp" alt="A drink being poured at dinner" fill sizes="(max-width: 800px) 35vw, 220px" loading="eager" />
                  </div>
                  <figcaption>Leo’s photo</figcaption>
                </figure>
              </div>
              <SelectionTray />
            </div>
          </figure>
        </section>
        <section className="flow" id="how" aria-labelledby="flow-title">
          <div className="shell">
            <h2 id="flow-title">How Friday’s album would work</h2>
            <ol className="steps" role="list">
              <li>
                <div className="step-art hangout">
                  <div className="mock">
                    <p className="mock-label">Suggested hangout</p>
                    <AlbumTitle />
                    <AlbumAudience />
                  </div>
                </div>
                <h3><span>1.</span> A hangout becomes an album</h3>
                <p className="step-copy">
                  Flashbacks would use nearby detection to suggest one album for
                  the friends using the app who were at dinner together.
                </p>
              </li>
              <li>
                <div className="step-art picks">
                  <div className="mock">
                    <AlbumTitle />
                    <SelectionTray />
                  </div>
                </div>
                <h3><span>2.</span> Everyone chooses their own photos</h3>
                <p className="step-copy">
                  Pick which of your photos to add. You’d see who can view them
                  before you share.
                </p>
              </li>
              <li>
                <div className="step-art shared">
                  <div className="mock album-list">
                    <div className="new-photo">
                      <strong>Leo added a photo</strong>
                      <span>Saturday morning</span>
                    </div>
                    <div className="recent-album">
                      <div className="cover-photo">
                        <Image src="/photos/dinner.webp" alt="" fill sizes="40px" />
                      </div>
                      <AlbumTitle />
                    </div>
                    <div className="older-album">
                      <strong>Sunday brunch</strong>
                      <time dateTime="2026-11-29">Nov 29</time>
                    </div>
                  </div>
                </div>
                <h3><span>3.</span> Come back to Friday’s photos</h3>
                <p className="step-copy">
                  Leo can add a photo the next morning. When you want to find it
                  later, Friday dinner has its own album.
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
                The friends listed in the hangout album would see the photos you
                choose to add. We’re still working out whether and how people in a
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
