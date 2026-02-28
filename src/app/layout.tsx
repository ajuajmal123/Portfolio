import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ajmal | Full Stack Engineer",
  description: "Full Stack Engineer specializing in secure, scalable applications with strong backend architecture and clean frontend implementation.",
  openGraph: {
    title: "Ajmal | Full Stack Engineer",
    description: "Full Stack Engineer specializing in secure, scalable applications with strong backend architecture and clean frontend implementation.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajmal | Full Stack Engineer",
    description: "Full Stack Engineer specializing in secure, scalable applications with strong backend architecture and clean frontend implementation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased text-primary selection:bg-accent/30 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
