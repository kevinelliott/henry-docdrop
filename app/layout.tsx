import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocDrop — Document Collection for Accountants",
  description: "Stop chasing clients for tax documents. Send a document request link. Get everything back — organized, on time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
