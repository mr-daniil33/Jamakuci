import type { Metadata } from "next";
import { Inter, Arsenal_SC } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["200", "300"],
});

const arsenal_SC = Arsenal_SC({
  variable: "--font-arsenal-sc",
  subsets: ["cyrillic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "JamaKuci",
  description: "Комиксы",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={inter.variable + " " + arsenal_SC.variable}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
