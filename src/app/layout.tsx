import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gabriel Sacro - UI/UX Designer & Frontend Developer",
  description: "Creative UI/UX Designer & Frontend Developer crafting smooth, modern, and responsive web experiences.",
  keywords: ["UI/UX Design", "Frontend Development", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Gabriel Sacro" }],
  creator: "Gabriel Sacro",
  openGraph: {
    title: "Gabriel Sacro - UI/UX Designer & Frontend Developer",
    description: "Creative UI/UX Designer & Frontend Developer crafting smooth, modern, and responsive web experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Sacro - UI/UX Designer & Frontend Developer",
    description: "Creative UI/UX Designer & Frontend Developer crafting smooth, modern, and responsive web experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className} suppressHydrationWarning={true}>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
