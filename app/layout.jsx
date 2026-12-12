import "./globals.css";
import { preload } from "react-dom";
import { Bagel_Fat_One, Barlow_Semi_Condensed } from "next/font/google";

// A 1960s pop single: a fat, rounded logotype for the name and section
// titles, and a narrow grotesque for tracklists, labels and reading text.
// Self-hosted at build time by next/font.
const coverFont = Bagel_Fat_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cover",
  fallback: ["system-ui", "sans-serif"],
});
const textFont = Barlow_Semi_Condensed({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-text",
  fallback: ["system-ui", "sans-serif"],
});

const SITE_URL = "https://nova-woad-gamma.vercel.app";
const TITLE = "Nova — New Balance | Made for what’s next";
const DESCRIPTION =
  "Meet Nova. A new expression of performance, built for the long way forward.";
const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Nova — a New Balance performance concept sneaker",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Nova", "New Balance", "performance sneaker", "running shoes", "sneaker design"],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Nova — New Balance",
    locale: "en_US",
    title: "Nova — New Balance",
    description: "A new expression of performance.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nova — New Balance",
    description: "A new expression of performance.",
    images: [OG_IMAGE],
  },
};

export const viewport = {
  themeColor: "#ff5a00",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Nova — New Balance",
  inLanguage: "en",
};

export default function RootLayout({ children }) {
  // Start the hero's 3D assets in parallel with the JS bundles instead of
  // waiting for hydration and the scene chunk to request them.
  const fetchPreload = { as: "fetch", crossOrigin: "anonymous", fetchPriority: "high" };
  preload("/sneaker-optimized.glb?v=2", fetchPreload);
  preload("/draco/draco_wasm_wrapper.js", fetchPreload);
  preload("/draco/draco_decoder.wasm", fetchPreload);

  return (
    <html lang="en" className={`${coverFont.variable} ${textFont.variable}`}>
      {/* Browser extensions often inject attributes into <body> before hydration. */}
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
