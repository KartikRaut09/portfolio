import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { WorldProvider } from "@/components/providers/WorldProvider";
import { getProfileData } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0e0c22",
};

export function generateMetadata(): Metadata {
  const profile = getProfileData();
  const title = `${profile.name} — ${profile.role} | GenAI, LLM Agents & RAG`;

  return {
    title,
    description: profile.summary,
    metadataBase: new URL(profile.siteUrl),
    openGraph: {
      title,
      description: profile.summary,
      url: profile.siteUrl,
      siteName: `${profile.name} Portfolio`,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: profile.summary,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="night"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${pressStart.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <WorldProvider>{children}</WorldProvider>
      </body>
    </html>
  );
}
