import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nikhil Verma — Computer Science Engineer | Portfolio",
  description:
    "Personal software engineering portfolio of Nikhil Verma — Python Backend, Full-Stack Development, and Applied AI.",
  openGraph: {
    title: "Nikhil Verma — Computer Science Engineer | Portfolio",
    description:
      "Python Backend, Full-Stack Development, and Applied AI portfolio featuring engineering case studies, experience, and verified credentials.",
    type: "website",
    siteName: "Nikhil Verma",
    locale: "en_US",
  },
};

const initHeadScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initHeadScript }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#F8FAFC] font-sans text-[#0F172A] transition-colors duration-200 dark:bg-black dark:text-white">
        <ThemeProvider>
          <Preloader />
          <ScrollProgress />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
