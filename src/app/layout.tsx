import type { Metadata } from "next";
import "./globals.css";
import "./magorder.css";
import "./magorder-prototype.css";

export const metadata: Metadata = {
  title: "DELAMOTTE MagOrder",
  description: "DELAMOTTE internal ordering and stock management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
