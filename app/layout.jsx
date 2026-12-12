import "./globals.css";
import { preload } from "react-dom";
import { Barlow, Barlow_Condensed } from "next/font/google";

// Barlow Condensed for headlines and Barlow for reading: a sports pairing
// drawn from highway signage. Self-hosted at build time by next/font.
const displayFont = Barlow_Condensed({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-display",
  fallback: ["system-ui", "sans-serif"],
});

const textFont = Barlow({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-text",
  fallback: ["system-ui", "sans-serif"],
});

const SITE_URL = "https://nova-woad-gamma.vercel.app";
const TITLE = "Nova: a concept road-running shoe in 3D";
const DESCRIPTION =
  "Nova is a concept daily trainer with 38 mm of nitrogen-infused foam, a 6 mm drop and a zoned knit upper. Turn the 3D model, pick a colorway and size, and ask for launch news.";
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
    siteName: "Nova concept",
    locale: "en_US",
    title: "Nova, a concept running shoe",
    description: "A concept daily trainer: 38 mm of foam, a 6 mm drop and a zoned knit upper, shown as a live 3D model.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nova, a concept running shoe",
    description: "A concept daily trainer: 38 mm of foam, a 6 mm drop and a zoned knit upper, shown as a live 3D model.",
    images: [OG_IMAGE],
  },
};

export const viewport = {
  themeColor: "#f4f2ee",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Nova concept",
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
    <html lang="en" className={`${displayFont.variable} ${textFont.variable}`}>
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
