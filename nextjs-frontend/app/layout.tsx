import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
// import AuthWatcher from "@/components/AuthWatcher";

export const metadata: Metadata = {
  title: "Paytree.network",
  description: "Bytedocker payment aggregator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {/* <AuthWatcher /> */}
        {children}
        <Analytics />
      </body>
    </html>
  );
}
