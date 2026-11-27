import type { Metadata } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { name, siteUrl } from "./lib/site";

const lato = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../node_modules/@fontsource/lato/files/lato-latin-700-normal.woff2",
      weight: "700",
    },
  ],
  display: "swap",
  variable: "--font-lato",
});

const greatVibes = localFont({
  src: "../node_modules/@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-great-vibes",
});

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: name,
    template: `%s | ${name}`,
  },
  ...(googleVerification && { verification: { google: googleVerification } }),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lato.variable} ${greatVibes.variable}`}>
      <body>{children}</body>
    </html>
  );
}
