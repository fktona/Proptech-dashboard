import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "./components/nav";
import SubNav from "./components/sub-nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const euclid = localFont({
  variable: "--font-euclid",
  display: "swap",
  src: [
    { path: "../public/fonts/ecb-light.ttf",          weight: "300", style: "normal" },
    { path: "../public/fonts/ecb-light-italic.ttf",   weight: "300", style: "italic" },
    { path: "../public/fonts/ecb-regular.ttf",        weight: "400", style: "normal" },
    { path: "../public/fonts/ecb-italic.ttf",         weight: "400", style: "italic" },
    { path: "../public/fonts/ecb-medium.ttf",         weight: "500", style: "normal" },
    { path: "../public/fonts/ecb-medium-italic.ttf",  weight: "500", style: "italic" },
    { path: "../public/fonts/ecb-semibold.ttf",       weight: "600", style: "normal" },
    { path: "../public/fonts/ecb-semibold-italic.ttf",weight: "600", style: "italic" },
    { path: "../public/fonts/ecb-bold.ttf",           weight: "700", style: "normal" },
    { path: "../public/fonts/ecb-bold-italic.ttf",    weight: "700", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: "Proptech Dashboard",
  description: "A property technology dashboard for managing listings, users, sales overview, and budgeting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${euclid.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
      <div className="flex min-h-dvh w-full flex-1 flex-col font-euclid bg-white!">
        <Nav />
        <SubNav />
        <div className="flex w-full flex-1  flex-col min-h-0">{children}</div>
        </div>
        </body>
    </html>
  );
}
