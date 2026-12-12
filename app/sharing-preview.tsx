"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  { id: "dinner", alt: "Friends gathered around the dinner table" },
  { id: "toast", alt: "Raising a glass together" },
  { id: "friends", alt: "Friends talking over dinner" },
  { id: "pour", alt: "Pouring a drink at dinner" },
];
const friends = ["Maya", "Leo"];

function Icon({ name }: { name: "home" | "photos" | "people" }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "home" ? <><path d="m3 10 9-7 9 7v10H3Z" /><path d="M9 20v-7h6v7" /></> : name === "photos" ? <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 2h10M3 16l5-5 5 5 3-3 5 5" /><circle cx="16" cy="10" r="1" /></> : <><circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 4v2" /></>}
  </svg>;
}

export default function SharingPreview() {
  const [tab, setTab] = useState("Today");
  const [screen, setScreen] = useState<"feed" | "review" | "sent" | "album" | "photo">("feed");
  const [selected, setSelected] = useState(photos.map(photo => photo.id));
  const [recipients, setRecipients] = useState(friends);
  const [sentCount, setSentCount] = useState(0);
  const [sentTo, setSentTo] = useState("");
  const [viewedPhoto, setViewedPhoto] = useState(0);
  function restart() {
    setTab("Today"); setScreen("feed"); setSelected(photos.map(photo => photo.id)); setRecipients(friends); setSentCount(0);
  }
  return (
    <figure className="phone-concept app-demo" aria-label="Interactive Flashbacks demo">
      <div className="demo-device">
        <div className="demo-status" aria-hidden="true"><span>9:41</span><span className="demo-island" /><span>▮▮▮ <svg width="20" height="10" viewBox="0 0 24 12"><rect x="1" y="1" width="19" height="10" rx="3" fill="none" stroke="currentColor" /><rect x="3" y="3" width="15" height="6" rx="1" fill="currentColor" /><path d="M22 4v4" stroke="currentColor" /></svg></span></div>
        <div className="demo-content">
          {screen === "album" ? <>
            <div className="demo-toolbar"><button onClick={() => setScreen("feed")} aria-label="Back to Memories"><svg className="demo-back-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg><span>Memories</span></button><span>{photos.length} photos</span></div>
            <h3>Friday dinner</h3>
            <p className="demo-muted demo-date">June 14 · With Maya & Leo</p>
            <div className="demo-album-grid">{photos.map((photo, index) => <button key={photo.id} aria-label={`View photo: ${photo.alt}`} onClick={() => { setViewedPhoto(index); setScreen("photo"); }}><Image src={`/photos/${photo.id}.webp`} alt={photo.alt} fill sizes="160px" /></button>)}</div>
          </> : screen === "photo" ? <>
            <div className="demo-toolbar"><button onClick={() => setScreen("album")} aria-label="Back to Friday dinner album"><svg className="demo-back-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg><span>Friday dinner</span></button><span>{viewedPhoto + 1} of {photos.length}</span></div>
            <div className="demo-photo-view"><Image src={`/photos/${photos[viewedPhoto].id}.webp`} alt={photos[viewedPhoto].alt} fill sizes="320px" /></div>
            <div className="demo-photo-controls"><button aria-label="Previous photo" disabled={viewedPhoto === 0} onClick={() => setViewedPhoto(value => value - 1)}>←</button><span>{photos[viewedPhoto].alt}</span><button aria-label="Next photo" disabled={viewedPhoto === photos.length - 1} onClick={() => setViewedPhoto(value => value + 1)}>→</button></div>
          </> : screen === "review" ? <>
            <div className="demo-toolbar"><button onClick={() => setScreen("feed")} aria-label="Back to Today"><svg className="demo-back-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg><span>Today</span></button><span>Choose photos</span><span>{selected.length} selected</span></div>
            <h3>Friday dinner</h3><p className="demo-muted">Yesterday, 7:30–10:15 PM</p>
            <div className="demo-recipients">{friends.map(friend => <button key={friend} aria-pressed={recipients.includes(friend)} onClick={() => setRecipients(current => current.includes(friend) ? current.filter(name => name !== friend) : [...current, friend])}><span className="demo-avatar">{friend[0]}</span>{friend}<span>{recipients.includes(friend) ? "✓" : "+"}</span></button>)}</div>
            <div className="demo-selection">{photos.map(photo => <button key={photo.id} aria-label={`Select photo: ${photo.alt}`} aria-pressed={selected.includes(photo.id)} onClick={() => setSelected(current => current.includes(photo.id) ? current.filter(id => id !== photo.id) : [...current, photo.id])}><Image src={`/photos/${photo.id}.webp`} alt={photo.alt} fill sizes="160px" /><span className={selected.includes(photo.id) ? "is-selected" : ""}>{selected.includes(photo.id) ? "✓" : ""}</span></button>)}</div>
            <div className="demo-send"><p>Only the photos and friends you choose.</p><button className="demo-primary" disabled={!selected.length || !recipients.length} onClick={() => { setSentCount(selected.length); setSentTo(recipients.join(" & ")); setScreen("sent"); }}>Send {selected.length} {selected.length === 1 ? "photo" : "photos"}</button></div>
          </> : screen === "sent" ? <div className="demo-success" role="status"><span className="demo-success-check">✓</span><h3>Good times, shared.</h3><p>{sentCount} {sentCount === 1 ? "photo" : "photos"} for {sentTo}.</p><p className="demo-muted">That’s the idea. Try it again?</p><button className="demo-primary" onClick={restart}>Start again</button><button className="demo-text-button" onClick={() => { setTab("Memories"); setScreen("feed"); }}>View memories</button></div> : <>
            <div className="demo-title"><h3>{tab}</h3><span className="demo-avatar">J</span></div>
            {tab === "Today" ? <>
              <p className="demo-muted demo-date">Saturday, June 15</p>
              <div className="demo-nearby"><span className="demo-live-dot" /><span>With Maya & Leo</span><span className="demo-muted">Nearby</span></div>
              <div className="demo-section-label">Your time together</div>
              <article className="demo-hangout"><div className="demo-hangout-heading"><div><h4>Friday dinner</h4><p>Yesterday · With Maya & Leo</p></div><div className="demo-avatar-pair"><span>M</span><span>L</span></div></div><button className="demo-cover" onClick={() => setScreen("review")} aria-label="Review Friday dinner photos"><Image src="/photos/dinner.webp" alt={photos[0].alt} fill sizes="320px" /><span>4 photos to share</span></button><div className="demo-thumbnails">{photos.slice(1).map(photo => <Image key={photo.id} src={`/photos/${photo.id}.webp`} alt={photo.alt} width={90} height={65} />)}</div><button className="demo-primary" onClick={() => setScreen("review")}>Choose photos <span aria-hidden="true">↗</span></button></article>
            </> : tab === "Memories" ? <><p className="demo-muted demo-date">The moments you keep.</p><button className="demo-memory" onClick={() => setScreen("album")}><Image src="/photos/dinner.webp" alt="Friday dinner memory" fill sizes="320px" /><span><strong>Friday dinner</strong><small>Maya & Leo · {photos.length} photos</small></span></button></> : <><p className="demo-muted demo-date">Good company.</p>{friends.map(friend => <div className="demo-friend" key={friend}><span className="demo-avatar">{friend[0]}</span><div><strong>{friend}</strong><p>Connected friend</p></div><span className="demo-muted">✓</span></div>)}</>}
          </>}
        </div>
        {screen === "feed" && <nav className="demo-nav" aria-label="Demo navigation">{(["Today", "Memories", "Friends"] as const).map((name, index) => <button key={name} aria-current={tab === name ? "page" : undefined} onClick={() => setTab(name)}><Icon name={(["home", "photos", "people"] as const)[index]} /><span>{name}</span></button>)}</nav>}
        <div className="demo-home-bar" aria-hidden="true" />
      </div>
      <figcaption>Interactive demo</figcaption>
    </figure>
  );
}
