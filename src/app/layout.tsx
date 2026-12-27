import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import WhatsappFloat from "@/components/WhatsappFloat";
import SiteAnalytics from "@/components/SiteAnalytics";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "MATRYA | Desarrollo Web y Automatizaciones",
    template: "%s | MATRYA",
  },
  description:
    "Tecnología que trabaja para hacer crecer tu negocio. Sitios web rápidos y modernos, automatizaciones de procesos e integraciones a medida.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  keywords: [
    "desarrollo web",
    "automatizaciones con ia",
    "sitios web modernos",
    "integraciones de software",
    "automatización de procesos",
    "desarrollo nextjs",
    "matrya",
  ],
  authors: [{ name: "MATRYA" }],
  creator: "MATRYA",
  publisher: "MATRYA",
  metadataBase: new URL("https://matrya.cl"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://matrya.cl",
    title: "MATRYA | Desarrollo Web y Automatizaciones",
    description:
      "Sitios web, automatizaciones e integraciones a medida. Tecnología que trabaja para hacer crecer tu negocio.",
    siteName: "MATRYA",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MATRYA - Desarrollo web y automatizaciones",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MATRYA | Desarrollo Web y Automatizaciones",
    description:
      "Sitios web, automatizaciones e integraciones para hacer avanzar tu negocio.",
    images: ["/opengraph-image"],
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
  category: "technology",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={inter.variable}
      suppressHydrationWarning
    >
      <body className={`${inter.className} antialiased bg-white text-slate-900`}>
        <noscript><style>{".section-reveal { opacity: 1 !important; transform: none !important; } .contact-form, .hero-motion-toggle { display: none !important; }"}</style></noscript>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:p-4 focus:text-blue-700">Saltar al contenido</a>
        {children}
        <WhatsappFloat />
        <SiteAnalytics />
      </body>
    </html>
  );
}
