import type { ReactNode } from "react";
import BrandLogo from "./brand-logo";

export function Brand() {
  return <a className="brand" href="/" aria-label="Flashbacks home">
    <BrandLogo className="brand-mark" />{" "}flashbacks
  </a>;
}

export function SiteFooter() {
  return <footer className="shell site-footer">
    <Brand />
    <nav aria-label="Help and privacy" className="help-links">
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="/support">Support</a>
      <a href="/support#delete">Delete account</a>
    </nav>
    <span>© 2026 Flashbacks</span>
  </footer>;
}

export function Contact() {
  const email = "flashbacks.md@gmail.com";
  return <a href={"mailto:" + email}>{email}</a>;
}

export function InfoPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return <>
    <header className="shell info-header"><Brand /><a href="/">Back to home</a></header>
    <main className="info-page">
      <h1>{title}</h1>
      <p className="info-lead">{lead}</p>
      {children}
    </main>
    <SiteFooter />
  </>;
}
