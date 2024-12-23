import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReduxProvider } from "@/store/ReduxProvider";
import CompareCartButton from "@/components/compareButton/CompareCartButton";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kredits",
  description:
    "Landing page VPN Kredits Best VPN For Privacy, Country and Cheapest",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

export const viewport: Viewport = {
  themeColor: "#F53838",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
