import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import { ReactQueryProvider } from "@/providers/ReactQueryProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

import { StorefrontUI } from "@/components/layout/StorefrontUI";

export const metadata: Metadata = {
  title: "Nivest — Footwear & Lifestyle",
  description: "Discover modern footwear and lifestyle essentials at Nivest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ReactQueryProvider>
          <CartProvider>
            <StorefrontUI>
              {children}
            </StorefrontUI>
          </CartProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
