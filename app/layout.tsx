import type { Metadata } from "next";
import { Noto_Serif_JP } from 'next/font/google'
import "./globals.css";

const notoSerifJP = Noto_Serif_JP({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
})


export const metadata: Metadata = {
  title: "和風サイト",
  description: "和風のデモサイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={notoSerifJP.className}>

        {children}
      </body>
    </html>
  );
}
