import type { Metadata } from "next";
import Script from "next/script";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Himanshu Shimpi | Software Engineer",
  description:
    "Premium portfolio for a Software Engineer specializing in AI/ML, Cloud & DevOps, and Full-Stack Systems.",
  keywords: [
    "Software Engineer",
    "AI",
    "Machine Learning",
    "Cloud",
    "DevOps",
    "Full-Stack",
    "System Design",
  ],
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Himanshu Shimpi | Software Engineer",
    description:
      "Systems-focused engineer building scalable AI, cloud, and full-stack products.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Himanshu Shimpi | Software Engineer",
    description:
      "Systems-focused engineer building scalable AI, cloud, and full-stack products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
        <Script
          type="text/javascript"
          async
          src="https://cdn.credly.com/assets/utilities/embed.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
