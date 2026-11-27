import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import HomePart from "./components/HomePart";
import Services from "./components/Services";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import { portraitAlt } from "./components/Portrait";
import { description, jobTitle, name, noIndex, profiles, siteUrl } from "./lib/site";

const title = `${name} | ${jobTitle} in San Francisco`;
const socialImage = {
  url: new URL("og-image.jpg", siteUrl).href,
  width: 1200,
  height: 630,
  alt: `${portraitAlt} beside his name and title`,
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: noIndex
    ? { index: false, follow: true }
    : { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "profile",
    firstName: "Misagh",
    lastName: "Khateri",
    locale: "en_US",
    siteName: name,
    url: siteUrl,
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": siteUrl,
  name: title,
  description,
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}#misagh-khateri`,
    name,
    jobTitle,
    description:
      "Finance and banking professional based in San Francisco with experience in banking, sales, and financial market analysis.",
    image: new URL("misagh-khateri-720.webp", siteUrl).href,
    url: siteUrl,
    sameAs: Object.values(profiles),
    worksFor: { "@type": "Organization", name: "JPMorgan Chase" },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HomePart />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <SmoothScroll />
    </>
  );
}
