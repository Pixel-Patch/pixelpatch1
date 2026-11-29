import { Press_Start_2P, Playfair_Display, Montserrat, Lora } from "next/font/google";
import "./globals.css";

const display = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const heading = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });
const body = Montserrat({ subsets: ["latin"], variable: "--font-body" });
const accent = Lora({ subsets: ["latin"], variable: "--font-accent", style: ["normal", "italic"] });

export const metadata = {
  title: "Pixel-Patch | Web Engineering, Automation & Digital Presence",
  description:
    "Custom Shopify and Next.js development, workflow automation, and brand identity for growing businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${heading.variable} ${body.variable} ${accent.variable}`}>
      <body>{children}</body>
    </html>
  );
}
