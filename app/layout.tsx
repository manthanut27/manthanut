import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Manthan Utekar — Full-Stack Developer",
  description:
    "Portfolio of Manthan Utekar, a 19-year-old full-stack developer from Mumbai. Building production-grade React, Node.js, and AI-powered web applications.",
  keywords: [
    "Manthan Utekar",
    "Full-Stack Developer",
    "React Developer",
    "Frontend Engineer",
    "Mumbai Developer",
    "Portfolio",
    "Web Developer",
    "Node.js",
    "Freelance Developer",
  ],
  authors: [{ name: "Manthan Utekar" }],
  creator: "Manthan Utekar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://manthanut.site",
    title: "Manthan Utekar — Full-Stack Developer",
    description:
      "Building products that ship. Full-stack developer specializing in React, Node.js, and AI-powered applications.",
    siteName: "Manthan Utekar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manthan Utekar — Full-Stack Developer",
    description: "Building products that ship.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#171721" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
