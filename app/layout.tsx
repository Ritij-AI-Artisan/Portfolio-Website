import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Effects from "@/components/Effects";
import { GoogleAnalytics } from "@next/third-parties/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ritij.in"),
  title: "Ritij Srivastava — GTM Engineer & AI Systems Builder",
  description:
    "I build automated outbound engines, n8n/AI workflows, and HubSpot revenue pipelines from scratch that run without babysitting.",
  keywords: [
    "GTM Engineer",
    "AI Systems Builder",
    "HubSpot CRM",
    "n8n Automation",
    "Revenue Operations",
    "Outbound Automation",
    "Ritij Srivastava",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-body antialiased bg-[#F7F2EA] text-[#0C0B09]`}
      >
        {children}
        <Effects />
      </body>
      <GoogleAnalytics gaId="G-VJVM4W8WE2" />
    </html>
  );
}
