import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legislation Graph",
  description: "Explore connections between Australian laws and sections",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
