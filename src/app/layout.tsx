import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "COSMOS — Where Stone Meets Starlight",
  description:
    "An immersive scrollytelling experience through classical sculpture and celestial portals. Explore the divine intersection of art, light, and the infinite.",
  keywords: [
    "cosmos",
    "scrollytelling",
    "3D animation",
    "classical sculpture",
    "immersive experience",
  ],
  openGraph: {
    title: "COSMOS — Where Stone Meets Starlight",
    description:
      "An immersive scrollytelling experience through classical sculpture and celestial portals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
