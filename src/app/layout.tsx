import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ weight: ["400", "500", "600", "700", "800", "900"], subsets: ["latin"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "NNB Products - Fresh Dairy Delivered Daily",
  description: "Farm-fresh dairy products delivered to your doorstep. Premium quality milk, ghee, paneer, butter, and more from NNB Products.",
  keywords: "dairy, fresh milk, ghee, paneer, butter, NNB Products",
  openGraph: { title: "NNB Products", description: "Freshness You Can Trust, Quality You Can Taste." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
