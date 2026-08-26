import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aayush Punia — Agentic AI & ML Engineer",
  description:
    "CS undergrad at LPU building agentic AI systems — RAG pipelines, LLM-grounded automation, and real-time ML. Flagship project: line-level fault localisation in C++ at Infineon Technologies Hackathon.",
  authors: [{ name: "Aayush Punia" }],
  keywords: [
    "Aayush Punia",
    "Agentic AI",
    "RAG",
    "LLM",
    "Machine Learning",
    "Data Science",
    "Computer Vision",
    "NLP",
    "Portfolio",
  ],
  openGraph: {
    title: "Aayush Punia — Agentic AI & ML Engineer",
    description:
      "CS undergrad building agentic AI systems — RAG, LLMs, real-time ML, and cloud/DevOps.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-black text-white selection:bg-electric/20 selection:text-white relative">
        <Preloader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
