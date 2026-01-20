import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIGHT RUN 2025",
  description: "Join the ultimate night run experience.",
  icons: "/favicon.png",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="/assets/index-OwBvqK36.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
