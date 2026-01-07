import type { Metadata } from "next";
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
  title: "Roadmap",
  description: "A comprehensive learning roadmap for aspiring AI/ML engineers with progress tracking and structured learning path.",
  keywords: ["AI", "Machine Learning", "Roadmap", "Python", "Data Science", "Deep Learning", "MLOps"],
  authors: [{ name: "AI/ML Roadmap" }],
  openGraph: {
    title: "AI/ML Engineer Roadmap",
    description: "Master AI & Machine Learning with our structured learning path",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
