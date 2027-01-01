import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { ToastProvider } from "@/components/Toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Marvel Explorer",
    template: "%s | Marvel Explorer",
  },
  description: "Explore characters, stories, and universes in Marvel Explorer.",
  openGraph: {
    title: "Marvel Explorer",
    description: "Explore characters, stories, and universes in Marvel Explorer.",
    type: "website",
    siteName: "Marvel Explorer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marvel Explorer",
    description: "Explore characters, stories, and universes in Marvel Explorer.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <ToastProvider>
          <Header />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
