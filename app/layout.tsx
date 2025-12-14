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
  title: "AI Breast Cancer Detection | Advanced Early Detection Technology",
  description: "Revolutionary AI-powered breast cancer detection system with 99.2% accuracy. Fast, reliable, and trusted by healthcare professionals worldwide.",
  keywords: "AI breast cancer detection, mammography AI, early cancer detection, medical AI, breast cancer screening",
  authors: [{ name: "AI Detection Team" }],
  openGraph: {
    title: "AI Breast Cancer Detection",
    description: "Advanced AI-powered solution for early breast cancer detection",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
