import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
const manrope = Manrope({
  variable: "--font-headline",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UrbanFlow - Real-Time Bus Tracking System",
  description: "Live tracking and arrival prediction for a more efficient city commute.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${manrope.variable} ${inter.variable} bg-surface text-on-surface antialiased flex flex-col min-h-screen pt-[72px]`}
      >
        {children}
      </body>
    </html>
  );
}
