import type { Metadata } from "next";
import { Playfair_Display, Inter, Noto_Sans_Thai } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://chaiya.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chaiya Company Limited — International Trading House",
    template: "%s · Chaiya Company Limited",
  },
  description:
    "Chaiya is an international trading house connecting global suppliers with trusted buyers across agricultural and industrial commodity markets — built on 25+ years of import-export experience.",
  applicationName: "Chaiya Company Limited",
  openGraph: {
    type: "website",
    siteName: "Chaiya Company Limited",
    title: "Chaiya Company Limited — International Trading House",
    description:
      "Connecting global suppliers with trusted buyers across agricultural and industrial commodity markets.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Chaiya Company Limited",
    description:
      "International trading house — agricultural and industrial commodities.",
  },
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      th: "/th",
    },
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const h = await headers();
  const pathname = h.get("x-pathname") ?? "/";
  const lang = pathname.startsWith("/th") ? "th" : "en";

  return (
    <html
      lang={lang}
      className={`${playfair.variable} ${inter.variable} ${notoSansThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink-900">
        {children}
      </body>
    </html>
  );
}
