import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./legacy.css";

export const metadata: Metadata = {
  title: "NIGHT RUN 2025",
  description: "Join the ultimate night run experience.",
  authors: [{ name: "MGX" }],
  icons: {
    icon: "https://public-frontend-cos.metadl.com/mgx/img/favicon.png",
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
        <div id="root"></div>
        {children}
        <Script src="/assets/main.js" strategy="afterInteractive" type="module" />
      </body>
    </html>
  );
}
