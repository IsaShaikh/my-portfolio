import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/shared/CustomCursor";
import Loader from "@/components/shared/Loader";
import MatrixRain from "@/components/shared/MatrixRain";
import ThemeSwitcher, { ThemeProvider } from "@/components/shared/ThemeSwitcher";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Isa Shaikh | Full-Stack & AI Engineer",
  description: "Portfolio of Isa Zafar Alam Shaikh. Building immutable architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} dark scroll-smooth`}
    >
      <body className="relative overflow-x-hidden font-sans text-zinc-200 antialiased selection:bg-[rgba(var(--theme-shadow-rgb),0.3)] selection:text-zinc-50">
        <Loader />
        <ThemeProvider>
          <MatrixRain />
          <CustomCursor />
          {children}
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
