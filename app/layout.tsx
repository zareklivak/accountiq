import type { Metadata } from "next";
import { Spectral, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Display: Spectral - the gravitas of the legal record / brief.
const display = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
// Body/UI: Public Sans - the US government design-system face. Civic, evidentiary,
// built for courts and agencies, and highly legible.
const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
// Data: IBM Plex Mono - timestamps, record IDs, metrics, and the exhibit stamps.
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AccountIQ - Living Account Document",
  description: "Account intelligence for sellers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body style={{ fontFamily: "var(--font-body), Helvetica Neue, Helvetica, Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
