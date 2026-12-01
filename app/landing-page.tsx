import Image from "next/image";
import WaitlistForm from "./waitlist-form";

const photos = ["toast", "pour", "friends"];

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Flashbacks home">
      <span className="brand-icon" aria-hidden="true">
        ✳
      </span>{" "}
      Flashbacks<span className="brand-dot">.</span>
    </a>
  );
}

export default function LandingPage({ source }: { source?: string }) {
  return (
    <>
      <header className="shell site-header">
        <Brand />
        <a className="header-link" href="#how">
          How it works <span aria-hidden="true">↘</span>
        </a>
      </header>
      <main>
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy" id="waitlist">
            <p className="eyebrow">
              <span aria-hidden="true" /> Coming soon
            </p>
            <h1 id="hero-title">
              The good photos
              <br className="desktop-break" /> are on your{" "}
              <br className="desktop-break" />
              <em>friends’ phones.</em>
            </h1>
            <p className="intro">
              After a hangout, pick the photos you want to share. Flashbacks
              sends your picks to the friends who were there.
            </p>
            <WaitlistForm source={source} />
          </div>
          <figure className="hero-visual">
            <div className="hero-photo">
              <Image
                src="/photos/dinner.webp"
                alt="Friends laughing around a backyard dinner table under string lights"
                fill
                preload
                sizes="(max-width: 800px) 95vw, 52vw"
              />
            </div>
            <figcaption className="photo-tag">
              <span aria-hidden="true">✦</span> Friday night, from everyone’s
              camera roll.
            </figcaption>
          </figure>
        </section>
        <section className="flow" id="how" aria-labelledby="flow-title">
          <div className="shell">
            <h2 id="flow-title">
              From hangout to <em>camera roll.</em>
            </h2>
            <ol className="steps">
              <li>
                <div className="step-art hangout">
                  <Image
                    src="/photos/friends.webp"
                    alt=""
                    fill
                    sizes="(max-width: 650px) 90vw, 32vw"
                  />
                </div>
                <h3>Hang out</h3>
                <p>
                  Follow your friends once. We’re building Bluetooth detection
                  to recognize when you spend time together.
                </p>
              </li>
              <li>
                <div className="step-art picks" aria-hidden="true">
                  <div className="mock">
                    <strong>Friday night</strong>
                    <div className="thumbnails">
                      {photos.map((photo, index) => (
                        <div key={photo}>
                          <Image
                            src={`/photos/${photo}.webp`}
                            alt=""
                            fill
                            sizes="96px"
                          />
                          {index !== 1 && <span>✓</span>}
                        </div>
                      ))}
                    </div>
                    <span className="mock-label">2 selected</span>
                  </div>
                </div>
                <h3>Pick your photos</h3>
                <p>
                  Open the hangout and choose which photos you want to share.
                </p>
              </li>
              <li>
                <div className="step-art shared" aria-hidden="true">
                  <div className="mock share-mock">
                    <span className="share-icon">↗</span>
                    <div>
                      <strong>Photos shared</strong>
                      <small>2 photos · Friends from Friday night</small>
                    </div>
                  </div>
                </div>
                <h3>Share with the group</h3>
                <p>
                  Your picks go to the friends who were there. You’ll get the
                  photos they choose to share, too.
                </p>
              </li>
            </ol>
            <a className="button bottom-cta" href="#waitlist">
              Join the waitlist <span aria-hidden="true">↑</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="shell site-footer">
        <Brand />
        <span>© 2026 Flashbacks</span>
      </footer>
    </>
  );
}
