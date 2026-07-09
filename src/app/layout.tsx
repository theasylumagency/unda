import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Georgian } from "next/font/google";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ScrollReveal from "@/components/site/ScrollReveal";
import "./globals.css";

const inter = Inter({
  variable: "--font-display-src",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-src",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const notoSansGeorgian = Noto_Sans_Georgian({
  variable: "--font-geo-src",
  subsets: ["georgian"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = "https://unda.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "unda.ai — თქვენი სოციალური ქსელების AI მენეჯერი",
  description:
    "unda.ai სწავლობს თქვენს ბრენდს, ქმნის პოსტების იდეებს, წერს ტექსტებს, ამზადებს ვიზუალურ მიმართულებებს, აწყობს კალენდარს და გეხმარებათ გამოქვეყნებაში — თქვენი კონტროლით ან მინიმალური ჩარევით.",
  openGraph: {
    title: "unda.ai — თქვენი სოციალური ქსელების AI მენეჯერი",
    description:
      "სოციალური ქსელების მართვა იდეიდან გამოქვეყნებამდე — თქვენი ბრენდის კონტროლით.",
    url: siteUrl,
    siteName: "unda.ai",
    locale: "ka_GE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "unda.ai — თქვენი სოციალური ქსელების AI მენეჯერი",
    description:
      "სოციალური ქსელების მართვა იდეიდან გამოქვეყნებამდე — თქვენი ბრენდის კონტროლით.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ka"
      className={`${inter.variable} ${jetbrainsMono.variable} ${notoSansGeorgian.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
