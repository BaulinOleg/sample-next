import React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/header/Header"
import Footer from "@/components/footer/Footer"


export const metadata: Metadata = {
  title: "Next (TypeScript) sample",
  description: "Шаблон Next.js",
  icons: {
    icon: '/icons/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
      <Header />
        {children}
      <Footer />
      </body>
    </html>
  );
}
