import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./main.css";

export const metadata: Metadata = {
  title: "NIGHT RUN 2025",
  description: "Join the ultimate night run experience.",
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
      <body>
        {children}
        <Script
          src="/assets/main.js"
          strategy="afterInteractive"
          type="module"
        />
      </body>
    </html>
  );
}
