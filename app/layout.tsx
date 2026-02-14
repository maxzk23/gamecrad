import type { Metadata } from "next";
import { Noto_Sans_Thai, Sriracha } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-body",
});

const sriracha = Sriracha({
  subsets: ["thai"],
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Love Card Mini Game",
  description: "เว็บมินิเกมสุ่มการ์ดทำนายความรัก 5 ใบ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} ${sriracha.variable}`}>{children}</body>
    </html>
  );
}
