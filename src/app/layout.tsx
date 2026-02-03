import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIGHT RUN 2025",
  description: "Join the ultimate night run experience.",
  authors: [{ name: "MGX" }],
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/main.css" />
      </head>
      <body>
        {children}
        <Script src="/assets/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
