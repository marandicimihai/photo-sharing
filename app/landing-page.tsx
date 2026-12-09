import Image from "next/image";
import LandingMotion from "./landing-motion";
import BrandLogo from "./brand-logo";
import BetaSection from "./beta-section";
import WaitlistForm from "./waitlist-form";
import SharingPreview from "./sharing-preview";

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Flashbacks home">
      <BrandLogo className="brand-mark" />{" "}
      flashbacks
    </a>
  );
}
const questions = [
  [
    "Do my friends need Flashbacks?",
    "The planned hangout detection would work with connected friends using Flashbacks. Receiving without the app is unresolved. Web links and exporting to a chat are research ideas, not committed features.",
  ],
  [
    "Who would receive my photos?",
    "In the proposed flow, you review the suggested photos and named recipients before sending. How sharing permission, consent of people pictured and recipient access would work is still being decided.",
  ],
  [
    "What would Bluetooth and location be used for?",
    "To help identify time spent near connected friends, so Flashbacks could suggest relevant photos afterward. Detection reliability, battery impact, location-data storage and visibility still need to be worked out and tested.",
  ],
  [
    "What is still being worked out?",
    "Flashbacks is still in development. Suggestion quality, sharing controls, deletion after sending and data handling are unresolved. Separate friend albums are planned; group albums are under consideration. There is no chat, and no launch date yet.",
  ],
];
export default function LandingPage({ source }: { source?: string }) {
  return (
    <>
      <LandingMotion />
      <header className="shell site-header">
        <Brand />
        <nav aria-label="Main">
          <a href="#concept">The idea</a>
          <a href="#waitlist" className="nav-cta">
            Keep me posted <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main>
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="status">
              <span /> In development
            </p>
            <h1 id="hero-title">See which photos to share after a hangout.</h1>
            <p className="intro">
              The idea: suggest photos from your camera roll to share with the
              friends you spent time with.
            </p>
            <div className="hero-actions">
              <a className="button" href="#waitlist">
                Notify me at launch
              </a>
              <a className="text-link" href="#concept">
                Explore the concept <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="photo-label">A Friday worth keeping.</div>
            <div className="hero-photo">
              <Image
                src="/photos/dinner.webp"
                alt="Friends gathered around a dinner table outside"
                fill
                sizes="(max-width: 760px) 90vw, 550px"
                preload
              />
            </div>
            <div className="suggestion-slip">
              <div className="slip-icon" aria-hidden="true"><BrandLogo /></div>
              <div>
                <strong>A few photos for Maya & Leo</strong>
                <p>From your Friday dinner</p>
              </div>
              <div className="slip-thumbs">
                {["toast", "friends"].map((id) => (
                  <Image
                    key={id}
                    src={`/photos/${id}.webp`}
                    width={48}
                    height={58}
                    alt=""
                  />
                ))}
              </div>
            </div>
            <p className="art-note">App concept · Sample photos</p>
          </div>
        </section>
        <section className="shell moment" aria-labelledby="moment-title">
          <div className="moment-title">
            <BrandLogo className="tiny-spark" />
            <h2 id="moment-title">
              The evening ends.
              <br />
              The photos are still on your phones.
            </h2>
          </div>
          <div className="moment-story">
            <div className="story-strip">
              <figure>
                <Image
                  src="/photos/toast.webp"
                  alt="Friends raising glasses at dinner"
                  width={210}
                  height={140}
                />
                <figcaption>A toast on your phone.</figcaption>
              </figure>
              <figure>
                <Image
                  src="/photos/friends.webp"
                  alt="Friends sitting together at the table"
                  width={210}
                  height={140}
                />
                <figcaption>A moment on theirs.</figcaption>
              </figure>
              <div className="home-symbol" aria-hidden="true">
                ⌂<small>Back home</small>
              </div>
            </div>
            <p>
              Some photos are worth sending. Flashbacks would help you find them
              while the evening is still fresh.
            </p>
          </div>
        </section>
        <section
          className="concept-section"
          id="concept"
          aria-labelledby="concept-title"
        >
          <div className="shell concept-layout">
            <div className="concept-copy">
              <p className="section-tag">A look inside</p>
              <h2 id="concept-title">One evening.<br /> A few good photos.</h2>
              <p>A Friday dinner, the friends who were there, and a few photos from the evening. Here’s how an album could look in Flashbacks.</p>
              <p className="quiet-note">An early app concept, illustrated with sample photos.</p>
            </div>
            <SharingPreview />
          </div>
        </section>
        <section className="shell fits" aria-labelledby="fits-title">
          <div className="fits-heading">
            <p className="section-tag">The proposed experience</p>
            <h2 id="fits-title">
              From being together
              <br />
              to looking back.
            </h2>
          </div>
          <div className="fits-grid">
            <div className="detection">
              <div
                className="proximity-art"
                aria-label="You near connected friends Maya and Leo"
              >
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <span className="person person-you">You</span>
                <span className="person person-maya">Maya</span>
                <span className="person person-leo">Leo</span>
                <span className="near-label">Time together</span>
              </div>
              <h3>A starting point for suggestions.</h3>
              <p>
                Planned Bluetooth and location detection would help identify
                hangouts with connected friends. That context could help surface
                photos worth reviewing afterward.
              </p>
            </div>
            <div className="album">
              <div className="album-art">
                <div className="album-spine" />
                <Image
                  src="/photos/friends.webp"
                  width={260}
                  height={170}
                  alt="Sample cover photo for an album with Maya"
                />
                <div className="album-caption">
                  <span>
                    With Maya<small>Planned friend album</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </div>
              </div>
              <h3>A place to find them again.</h3>
              <p>
                After you send, the idea is to keep shared photos in a separate
                album for each friend. Photos you receive would have a place
                there, too.
              </p>
            </div>
          </div>
        </section>
        <BetaSection />
        <section className="shell questions" aria-labelledby="questions-title">
          <div>
            <p className="section-tag">A few things to know</p>
            <h2 id="questions-title">
              Good questions.
              <br />
              Some open answers.
            </h2>
          </div>
          <div className="faq">
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section
          className="signup-section"
          id="waitlist"
          aria-labelledby="signup-title"
        >
          <div className="shell signup-inner">
            <BrandLogo className="signup-spark" />
            <p className="status">
              <span /> Still taking shape
            </p>
            <h2 id="signup-title">
              Get an email when
              <br />
              Flashbacks is ready.
            </h2>
            <WaitlistForm source={source} />
          </div>
        </section>
      </main>
      <footer className="shell site-footer">
        <Brand />
        <span>An idea for time with friends.</span>
        <span>© 2026 Flashbacks</span>
      </footer>
    </>
  );
}
