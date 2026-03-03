import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

export const metadata: Metadata = {
  title: "K2 Sign Media | สินค้าและบริการครบวงจร",
  description: "สั่งทำป้าย ของพรีเมียม และเสื้อผ้าสกรีน คำนวณราคาแบบ Real-time — K2 Sign Media",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={notoSansThai.variable}>
      <body
        className="antialiased min-h-screen bg-slate-50 text-slate-900 selection:bg-rose-100 flex flex-col"
        style={{ fontFamily: "var(--font-noto-sans-thai), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
