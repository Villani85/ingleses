import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIGHT RUN 2025",
  description: "Join the ultimate night run experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/index-OwBvqK36.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
