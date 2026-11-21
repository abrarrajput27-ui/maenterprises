import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071c36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://maenterprises.in"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "MA Enterprises | Premium Construction, Renovation & Interior Services in Delhi NCR",
    template: "%s | MA Enterprises",
  },
  description:
    "Leading construction company, home renovation contractor, luxury interior designer, and MEP subcontractor serving Noida, Greater Noida, Ghaziabad, and Delhi NCR.",
  keywords: [
    "construction company in Noida",
    "construction company in Ghaziabad",
    "home renovation in Noida",
    "home renovation in Ghaziabad",
    "interior designer in Delhi NCR",
    "tile installation services",
    "painting contractor Noida",
    "electrical contractor Greater Noida",
    "plumbing services Delhi NCR",
    "false ceiling contractor",
    "waterproofing services Noida",
    "civil construction Greater Noida",
    "luxury villa construction Delhi NCR",
  ],
  authors: [{ name: "MA Enterprises" }],
  creator: "MA Enterprises",
  publisher: "MA Enterprises",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://maenterprises.in",
    siteName: "MA Enterprises",
    title: "MA Enterprises | Premium Construction, Renovation & Interior Platform",
    description:
      "Expert civil construction, complete home renovation, 3D interiors, large slab tile fixing, and MEP engineering across Delhi NCR.",
    images: [
      {
        url: "/assets/about-building-hd.jpg",
        width: 1200,
        height: 800,
        alt: "MA Enterprises Construction & Renovation Subcontractor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MA Enterprises | Construction & Renovation Platform",
    description:
      "Premium construction, luxury renovation, and civil MEP engineering in Delhi NCR.",
    images: ["/assets/about-building-hd.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
