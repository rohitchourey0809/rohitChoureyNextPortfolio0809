import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import NavMenu from "@/components/NavMenu";
import ScrollProgress from "@/components/ScrollProgress";
import { ThemeProvider } from "@/context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rohit Chourey | Full Stack Developer",
  description:
    "Portfolio of Rohit Chourey — Full Stack Developer specializing in React.js, Next.js, Node.js, and modern web technologies. 4+ years of experience building scalable web applications.",
  keywords:
    "Rohit Chourey, Full Stack Developer, React Developer, Next.js Developer, Frontend Engineer, Hyderabad, Web Developer Portfolio",
  authors: [{ name: "Rohit Chourey" }],
  openGraph: {
    title: "Rohit Chourey | Full Stack Developer",
    description:
      "Full Stack Developer with 4+ years experience in React, Next.js, Node.js and modern web technologies.",
    url: "https://rohitchourey.dev",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Chourey | Full Stack Developer",
    description: "Full Stack Developer — React, Next.js, Node.js",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="cyber" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <NavMenu />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
