import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crossware Studios",
  description: "High-impact storytelling and cinematic experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: '#000' }}>
        {children}
      </body>
    </html>
  );
}