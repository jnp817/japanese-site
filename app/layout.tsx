import type { Metadata } from "next";
import "./globals.css";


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
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
