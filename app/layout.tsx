import type { Metadata } from "next";
import { Onest, Geist_Mono } from "next/font/google";

import "./globals.css";
import "./page.css";
import "./life-in-germany/life_in_germany.css";
import "./hire-from-us/hire_from_us.css";
// import "./programme/programme.css";
import "./about-us/about_us.css";
import AosProvider from "@/components/common/aos_provider";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "BridgeBeyond",
  description: "BridgeBeyond Germany Nursing Programme",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen">
           
        <AosProvider />
        <Header />
          <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}