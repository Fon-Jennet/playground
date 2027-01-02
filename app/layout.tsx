import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "STREAMLINE",
  //description: "Monitor business performance, revenue, and quarterly analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-dvh w-full flex-col overflow-x-hidden bg-[#e9edf3] font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}