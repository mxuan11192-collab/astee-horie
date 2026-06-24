import { BackToTop } from "@/components/layout/BackToTop";
import { ChatWidgets } from "@/components/layout/ChatWidgets";
import { QuoteQuickModal } from "@/components/layout/QuoteQuickModal";
import { FloatingLanguageSwitcher } from "@/components/layout/FloatingLanguageSwitcher";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LocaleMetadata } from "@/components/seo/LocaleMetadata";
import type { Metadata } from "next";
import { Inter, Noto_Sans_JP, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-jp",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "The Gold of Toilet | ASTEE HORIE VN",
    template: "%s | ASTEE HORIE",
  },
  description:
    "ASTEE HORIE VN — premium decorative wall panels The Gold of Toilet. Japanese-inspired, Gold & Silver finishes.",
  keywords: [
    "The Gold of Toilet",
    "ASTEE HORIE",
    "tấm ốp tường",
    "wall panel",
    "decorative panel",
  ],
  openGraph: {
    title: "ASTEE HORIE",
    description: "Transform your space — Decorative wall panel concept",
    type: "website",
    locale: "vi_VN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <meta name="description" content={metadata.description as string} />
      </head>
      <body className={`${inter.variable} ${notoSansJp.variable} ${playfair.variable} min-h-screen font-sans antialiased`}>
        <ThemeProvider>
          <LocaleProvider>
            <LocaleMetadata />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
            <ChatWidgets />
            <QuoteQuickModal />
            <FloatingLanguageSwitcher />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
