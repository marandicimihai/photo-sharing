import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

const title = "Flashbacks | Photo suggestions for sharing with friends";
const description =
  "Find photos from time together and choose which ones to share with friends. Try the Flashbacks iPhone beta on TestFlight.";

export const metadata: Metadata = {
  icons: { icon: "/flashbacks-icon.png", apple: "/flashbacks-icon.png" },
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
