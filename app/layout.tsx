import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "申城十六面｜上海十六区城市漫游指南",
  description: "从黄浦到崇明，认识上海十六个区各自的风景、文化与生活方式。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
