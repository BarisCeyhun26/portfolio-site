import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Barış Ceyhun - Portfolyo",
  description: "Bilgisayar Mühendisliği öğrencisi. Yazılım geliştirme, web teknolojileri ve problem çözme konularında tutkulu.",
  keywords: ["Barış Ceyhun", "Portfolyo", "Web Developer", "Full-Stack Developer", "Bilgisayar Mühendisliği"],
  authors: [{ name: "Barış Ceyhun" }],
  openGraph: {
    title: "Barış Ceyhun - Portfolyo",
    description: "Bilgisayar Mühendisliği öğrencisi. Yazılım geliştirme, web teknolojileri ve problem çözme konularında tutkulu.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
