import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sentient Digital | SD Explore",
  description:
    "Explore opportunities. Discover solutions. Find the right technology to achieve your business goals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} light`}>
      <body className="min-h-screen bg-[#f4f9fe] text-[#0b192c] antialiased selection:bg-[#0d7377]/15 selection:text-[#0d7377]">
        {children}
      </body>
    </html>
  );
}
