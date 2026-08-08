import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "上海是个好地方",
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
