import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "North Star AI — Maya, the AI receptionist for UK dental clinics",
  description:
    "Maya answers every call, books patients into your diary, and follows up automatically. Get priority access or book a free demo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans bg-background text-white antialiased">
        {children}
      </body>
    </html>
  );
}
