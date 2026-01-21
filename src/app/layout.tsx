import type { Metadata } from "next";
import "./globals.css";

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
        {children}
      </body>
    </html>
  );
}
