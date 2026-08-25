import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatbotWidget from "@/components/chatbot/ChatbotWidget";
import MobileTabBar from "@/components/layout/MobileTabBar";
import Toaster from "@/components/common/Toast";
import AuthBootstrap from "@/components/auth/AuthBootstrap";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Lumi Beauty — Find Your Perfect Shade",
  description: "931 makeup products from 57 brands, filterable by shade, finish and price.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">
        <AuthBootstrap />
        <div className="min-h-screen bg-white">
          <Header />
          {children}
        </div>
        <Footer />
        <ChatbotWidget />
        <MobileTabBar />
        <Toaster />
      </body>
    </html>
  );
}
