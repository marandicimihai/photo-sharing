import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

const title = "Flashbacks | Photo suggestions for sharing with friends";
const description =
  "Flashbacks uses Bluetooth and location to recognize hangouts and suggests which photos from your camera roll to share with the friends who were there.";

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
