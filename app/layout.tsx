import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amir Hamidov — UI/UX Designer",
  description:
    "UI/UX Designer & Creative Technologist crafting digital experiences that blur the line between design and technology.",
  keywords: ["UI/UX Designer", "Portfolio", "Product Design", "Figma", "React", "Design Systems"],
  authors: [{ name: "Amir Hamidov" }],
  openGraph: {
    title: "Amir Hamidov — UI/UX Designer",
    description:
      "Crafting digital experiences that are visually striking and deeply functional.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amir Hamidov — UI/UX Designer",
    description: "Crafting digital experiences that are visually striking and deeply functional.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
