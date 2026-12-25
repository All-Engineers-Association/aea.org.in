import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({
  src: "../../public/fonts/anton-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-anton",
  display: "swap",
});

const geist = localFont({
  src: [
    { path: "../../public/fonts/geist-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/geist-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/geist-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aea.org.in"),
  title: "All Engineers Association (AEA) — Voice of Engineers",
  description:
    "All Engineers Association (AEA) — Voice of Engineers. A multidisciplinary engineering association building what is next.",
  icons: { icon: "/brand/favicon-64.png", apple: "/brand/apple-touch-icon.png" },
  openGraph: {
    title: "All Engineers Association (AEA) — Voice of Engineers",
    description:
      "All Engineers Association (AEA) — Voice of Engineers. A multidisciplinary engineering association building what is next.",
    images: ["/brand/logo-badge.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${geist.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
