import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartFiles - AI-Enhanced File Manager",
  description: "Modern file manager with AI-powered security and smart organization",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
