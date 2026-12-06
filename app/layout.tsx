import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

const title = "Flashbacks | One shared album for each hangout";
const description =
  "We’re building one shared album for each hangout. Everyone picks which photos to add, even after they get home. Join the waitlist for launch.";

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
