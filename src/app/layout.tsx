import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { GlobalOverlays } from "@/components/ui/GlobalOverlays";
import { Navigation } from "@/components/ui/Navigation";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["300", "400"],
  variable: "--font-devanagari",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vastraelan.com"),
  title: "VASTRA ÉLAN — Draped in Defiance | Luxury Indian Couture",
  description:
    "Vastra Élan is a luxury Indian fashion house uniting handloom Banarasi and Chanderi silk, real silver-gilt zari, and brutalist architectural tailoring.",
  openGraph: {
    title: "VASTRA ÉLAN — Draped in Defiance",
    description:
      "Handloom mulberry silk, real zari, and brutalist tailoring. Born in Jaipur and Varanasi.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Vastra Élan — Draped in Defiance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VASTRA ÉLAN — Draped in Defiance",
    description: "Luxury Indian couture house. Archive 01.",
    images: ["/assets/hero-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${devanagari.variable} ${jetbrains.variable}`}
    >
      <body className="bg-void font-sans text-bone antialiased">
        <SmoothScrollProvider>
          <GlobalOverlays />
          <Navigation />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
