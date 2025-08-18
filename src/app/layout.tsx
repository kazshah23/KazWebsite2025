import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ChatBot from "@/components/chat/ChatBot";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kazmain Shah - Full-Stack Developer",
  description: "Portfolio of Kazmain Shah - Full-Stack Developer specializing in AI, Cloud Computing, and Data Science. Currently pursuing Master's at UIUC.",
  keywords: "Kazmain Shah, Full-Stack Developer, Software Engineer, UIUC, AI, Machine Learning, Cloud Computing",
  authors: [{ name: "Kazmain Shah" }],
  openGraph: {
    title: "Kazmain Shah - Full-Stack Developer",
    description: "Portfolio showcasing projects in AI, data structures, algorithms, and full-stack development",
    url: "https://kazmainshah.com",
    siteName: "Kazmain Shah Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          {children}
          <ChatBot />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
