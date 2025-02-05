import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReduxProvider } from "@/store/ReduxProvider";
import CompareCartButton from "@/components/compareButton/CompareCartButton";
import Script from "next/script";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Сравните все онлайн кредитные компании 24/7 | Zaimyinfo.Kz",
  description:
    "Zaimyinfo.kz помогает найти надежные онлайн кредиты с быстрым одобрением и выгодными условиями от проверенных компаний в Казахстане.",
  // Additional metadata fields
  openGraph: {
    type: "website",
    url: "https://zaimyinfo.kz",
    title: "Сравните все онлайн кредитные компании 24/7 | Zaimyinfo.Kz",
    description:
      "Zaimyinfo.kz помогает найти надежные онлайн кредиты с быстрым одобрением и выгодными условиями от проверенных компаний в Казахстане.",
    images: [
      {
        url: "https://zaimyinfo.kz/assets/withlink.png",
        width: 1200,
        height: 630,
        alt: "все онлайн кредитные компании",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Сравните все онлайн кредитные компании 24/7 | Zaimyinfo.Kz",
    description: "Zaimyinfo.kz помогает найти...",
    images: ["https://zaimyinfo.kz/assets/withlink.png"],
  },
  robots: "follow, index",
  icons: {
    icon: "/favicon/favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

export const viewport: Viewport = {
  themeColor: "#F53838",
};

export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { slug: string };
}>) {
  const canonicalUrl = `https://zaimyinfo.kz/zaimy-online/${params.slug}`;
  return (
    <html lang="ru">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-K5RYP2WGQX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          
            gtag('config', 'G-K5RYP2WGQX');
          `}
        </Script>
        <meta
          name="google-site-verification"
          content="2g2NxBF1fsEjxfB8GYCu9jGp-5sXNWQoYJTxHi-EeRY"
        />
        <meta name="yandex-verification" content="17cc8b80c07cf28c" />
        <link rel="canonical" href={canonicalUrl} />
      </head>
      <body className={roboto.className}>
        <ReduxProvider>
          <Header />
          {children}
          <Footer />
          <CompareCartButton />
        </ReduxProvider>
      </body>
    </html>
  );
}
