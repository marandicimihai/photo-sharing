import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

const title = "Flashbacks | Automatic hangout and photo suggestions";
const description =
  "We’re building Flashbacks to detect hangouts with Bluetooth and suggest photos. Tap the notification to review and send. Friends’ photos save to your gallery.";

export const metadata: Metadata = {
  alternates: { canonical: "https://good-ones.vercel.app/" },
  title,
  description,
  openGraph: { type: "website", title, description, siteName: "Flashbacks" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
