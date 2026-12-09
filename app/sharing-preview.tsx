import Image from "next/image";
import BrandLogo from "./brand-logo";

export default function SharingPreview() {
  return (
    <figure className="phone-concept" aria-label="Flashbacks Friday dinner album concept">
      <div className="phone-frame">
        <div className="phone-status" aria-hidden="true"><span>9:41</span><span className="phone-island" /><span>▰</span></div>
        <div className="phone-app-header"><span className="phone-app-brand"><BrandLogo /> flashbacks</span><span className="phone-profile" aria-hidden="true">J</span></div>
        <div className="phone-album-heading"><p>Your time together</p><h3>Friday dinner</h3><p>With Maya & Leo <span aria-hidden="true">·</span> June 14</p></div>
        <div className="phone-photo-grid">
          <div className="phone-cover"><Image src="/photos/dinner.webp" alt="Friends gathered around the dinner table" fill sizes="(max-width: 370px) 240px, 320px" /></div>
          <div><Image src="/photos/toast.webp" alt="Raising a glass together" fill sizes="160px" /></div>
          <div><Image src="/photos/friends.webp" alt="Friends talking over dinner" fill sizes="160px" /></div>
        </div>
        <p className="phone-photo-count">3 photos from a good evening.</p>
        <div className="phone-bottom-nav" aria-hidden="true"><span className="phone-current"><span>▧</span>Albums</span><span><span>♧</span>Friends</span></div>
        <div className="phone-home-bar" aria-hidden="true" />
      </div>
      <figcaption>Proposed app interface · Sample photos</figcaption>
    </figure>
  );
}
