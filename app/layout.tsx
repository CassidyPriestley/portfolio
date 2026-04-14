import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Inter,
  Lato,
  Roboto_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { SpaceBackground } from "@/components";
import SceneLayer from "@/components/three/SceneLayer";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["100", "300", "400", "700", "900"],
});
const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cassidy Priestley",
  description: "Cassidy Priestley's portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`relative min-h-screen overflow-x-hidden ${inter.variable}
        ${lato.variable}
        ${robotoMono.variable}
        ${spaceGrotesk.variable}
        ${geistSans.variable}
        ${geistMono.variable}
 antialiased`}
      >
        <SpaceBackground />
        <SceneLayer />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
