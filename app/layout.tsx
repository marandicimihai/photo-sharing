import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  alternates: { canonical: "https://good-ones.vercel.app/" },
  title: "Flashbacks — Get the photos your friends took",
  description:
    "Pick the photos you want to share after a hangout. Flashbacks sends them to the friends who were there. Join the waitlist for launch.",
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
