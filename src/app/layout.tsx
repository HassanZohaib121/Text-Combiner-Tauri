import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Text combiner",
  description: "Combine multiple text files into one",
  authors: [
    {
      name: "Hassan Zohaib",
      url: "https://techpulseukltd.com",
    },
  ],
  keywords: [
    "text combiner",
    "file combiner",
    "merge text files",
    "combine text files",
    "text file merger",
    "file merger",
  ],
  creator: "Hassan Zohaib",
  openGraph: {
    title: "Text combiner",
    description: "Combine multiple text files into one",
    url: "https://textcombiner.techpulseukltd.com/",
    siteName: "Text combiner",
    images: [
      {
        url: "https://textcombiner.techpulseukltd.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Text combiner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Text combiner",
    description: "Combine multiple text files into one",
    images: ["https://textcombiner.techpulseukltd.com/og-image.png"],
    creator: "@hassanzohaib",
    site: "@hassanzohaib",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  themeColor: "#1e293b",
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
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
