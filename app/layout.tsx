import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Nilia Beytepe — Antakya Lezzetleri",
  description:
    "Hatay mutfağının köklü lezzetleri modern bir yorumla Ankara Beytepe'de. Serpme kahvaltı, Antakya mezeleri, el yapımı kavanoz ürünler ve catering hizmeti.",
  keywords: ["Nilia Beytepe", "Antakya mutfağı", "Hatay lezzetleri", "Ankara", "serpme kahvaltı"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <SmoothScrollProvider>
          <Navbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
