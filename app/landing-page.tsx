import BrandLogo from "./brand-logo";
import Image from "next/image";
import LandingMotion from "./landing-motion";
import { Brand, SiteFooter } from "./site-info";
import SharingPreview from "./sharing-preview";
import FeatureOrbit from "./feature-orbit";
import Faq from "./faq";
import BetaSlider from "./beta-slider";
import BetaParticles from "./beta-particles";

const questions = [
  ["Do my friends need Flashbacks?", "Yes. You both need the app and an accepted friend request to share through Flashbacks."],
  ["Does Flashbacks send photos automatically?", "You choose the photos and recipients before anything is sent. Check your selection carefully. Original files can include location data."],
  ["Why Bluetooth and location?", "They help identify when you spent time with friends. You can also choose photos manually from Today."],
  ["Who can see my profile?", "Other members can see your name, username and avatar before adding you. Viewing your profile alone gives them no access to your shared photos."],
];
export default function LandingPage() {
  return (
    <>
      <LandingMotion />
      <header className="shell site-header">
        <Brand />
        <nav aria-label="Main">
          <a href="#concept">The idea</a>
          <a href="#beta" className="nav-cta nav-beta">
            Join beta <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main>
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="status">
              <span /> iPhone beta
            </p>
            <h1 id="hero-title">Share photos with the friends who were there.</h1>
            <p className="intro">
              Flashbacks finds photos from your time together. You choose what to send and who gets it.
            </p>
            <div className="hero-actions">
              <a className="button" href="https://testflight.apple.com/join/3abJU27q">
                Join beta
              </a>
              <a className="text-link" href="#concept">
                Try the demo <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-photo">
              <Image
                src="/photos/dinner.webp"
                alt="Friends gathered around a dinner table outside"
                fill
                sizes="(max-width: 760px) 90vw, 550px"
                preload
              />
            </div>
            <button className="suggestion-slip" type="button" aria-label="Sample Flashbacks notification">
              <span className="slip-header">
                <span className="slip-icon" aria-hidden="true"><BrandLogo /></span>
                <span>Flashbacks</span>
                <span className="slip-time">now</span>
              </span>
              <span className="slip-content">
                <span className="slip-copy">
                  <strong>A few photos for Maya & Leo</strong>
                  <span className="slip-description">From your Friday dinner</span>
                </span>
                <Image
                  className="slip-thumbnail"
                  src="/photos/friends.webp"
                  width={44}
                  height={44}
                  alt=""
                />
              </span>
            </button>
            <p className="art-note">App concept · Sample photos</p>
          </div>
        </section>
        <section
          className="concept-section"
          id="concept"
          aria-labelledby="concept-title"
        >
          <div className="shell concept-layout">
            <div className="concept-copy">
              <h2 id="concept-title">Try it.<br /> Take a look around.</h2>
              <p>Explore the interactive demo. Open a hangout, choose photos and friends, then try sending. Everything here uses sample photos and people.</p>
            </div>
            <SharingPreview />
          </div>
        </section>
        <section className="shell fits" aria-labelledby="fits-title">
          <div className="fits-heading">
            <h2 id="fits-title">
              From being together
              <br />
              to looking back.
            </h2>
          </div>
          <FeatureOrbit>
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
              <h3>Automatic proximity detection.</h3>
              <p>
                Bluetooth and location detect time with friends and bring
                the photos from your hangout together.
              </p>
            </div>
            <div className="night-sharing">
              <div className="shared-moment-art" aria-label="Friday dinner: all 24 photos shared with you, Maya and Leo">
                <Image src="/photos/dinner.webp" width={580} height={380} alt="Friends sharing dinner outdoors" />
                <div className="shared-moment-caption">
                  <span>Friday dinner</span>
                  <div className="shared-moment-people" aria-hidden="true"><span>You</span><span>M</span><span>L</span></div>
                </div>
                <div className="shared-moment-status"><span aria-hidden="true">✓</span><div><strong>Everyone has all 24 photos</strong><small>Shared tonight with Maya & Leo</small></div></div>
              </div>
              <h3>Choose what to share.</h3>
              <p>
                Review the photos and names before you send. Your friends can share their shots back.
              </p>
            </div>
            <div className="looking-back">
              <div className="hangout-history" aria-label="Memories automatically grouped by hangout">
                <div className="history-month">Your hangouts</div>
                {[
                  ["dinner.webp", "Friday dinner", "Maya & Leo", "Dec 11"],
                  ["beach-picnic.jpg", "Beach picnic", "Maya & Alex", "Dec 5"],
                  ["forest-hike.jpg", "A walk in the woods", "Leo & Alex", "Nov 29"],
                ].map(([photo, title, friends, date]) => (
                  <div className="history-hangout" key={title}>
                    <Image src={`/photos/${photo}`} width={60} height={60} alt={title} />
                    <div><strong>{title}</strong><small>{friends}</small></div>
                    <time>{date}</time>
                  </div>
                ))}
              </div>
              <h3>Looking back, together.</h3>
              <p>
                Revisit moments with friends, automatically sorted by hangout.
                The whole evening together, beyond an endless camera roll.
              </p>
            </div>
          </FeatureOrbit>
        </section>
        <section className="shell questions" aria-labelledby="questions-title">
          <div>
            <p className="section-tag">A few things to know</p>
            <h2 id="questions-title">
              Common questions.
            </h2>
          </div>
          <Faq questions={questions} />
        </section>
        <section
          className="signup-section"
          id="beta"
          aria-labelledby="signup-title"
        >
          <BetaParticles />
          <div className="shell signup-inner">
            <p className="signup-badge">We're still building</p>
            <h2 id="signup-title">Join the beta</h2>
            <p className="signup-description">
              Try an early version of Flashbacks and help shape what comes next.
            </p>
            <BetaSlider />
            <p className="signup-beta-note">For iPhone, through TestFlight. An early build, with more to come.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
