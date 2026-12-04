
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "./components/Footer";
import CookieNotice from "./components/CookieNotice";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DCF Tech Service",
  description:
    "DCF Tech Service - Technology repairs, software support and technical solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* PAGE CONTENT */}
        {children}

        {/* COOKIE NOTICE */}
        <CookieNotice />

        {/* GLOBAL FOOTER */}
        <Footer />

      </body>
    </html>
  );
}
