import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RemoteTravel.ie – Experience the World, Support the Local",
  description: "Virtual travel experiences that fund local conservation and communities.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
