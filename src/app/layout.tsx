import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import "./globals.css";

const siteTitle = "Computer Science Learning, DSA & GATE CS | CSE Guru";
const siteDescription =
  "Learn data structures and algorithms, operating systems, theory of computation, and GATE CS with clear lessons, video playlists, and quick revision from CSE Guru.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cseguru.com"),
  applicationName: "CSE Guru",
  title: {
    default: siteTitle,
    template: "%s | CSE Guru",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "CSE Guru",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/CSEGuruLogo.png",
        width: 1570,
        height: 1001,
        alt: "CSE Guru computer science learning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/CSEGuruLogo.png"],
  },
  icons: {
    icon: "/CSEGuruLogo.png",
  },
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics script loader */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={`${inter.variable} antialiased`}>
        <Suspense fallback={null}>
          <AnalyticsProvider />
        </Suspense>
        <Header />

        <main className="max-w-7xl mx-auto p-4 pt-0 lg:p-0">{children}</main>

        <Footer />
      </body>
    </html>
  );
}