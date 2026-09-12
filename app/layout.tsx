import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";

export const metadata: Metadata = {
  title: "Art Through the Ages | 5,000 Years of Indian Artistic Expression",
  description:
    "An interactive digital museum journey through 5,000 years of Indian art history: Indus Valley, Mauryan, Gupta, Medieval Temple Art, Imperial Chola Bronzes in 3D, Mughal Miniatures, and Modern Masters.",
  keywords: [
    "Indian Art History",
    "Dancing Girl Mohenjo-daro",
    "Chola Bronze Nataraja",
    "Ashoka Lion Capital",
    "Sarnath Buddha",
    "Khajuraho Sculptures",
    "Mughal Miniatures",
    "Raja Ravi Varma",
    "Interactive Digital Museum",
  ],
  authors: [{ name: "Art Through the Ages Curatorial Team" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#08080a] text-[#f4efe6] antialiased selection:bg-amber-500 selection:text-black">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
