import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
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
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
