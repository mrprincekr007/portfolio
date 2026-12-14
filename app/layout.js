import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Emily Carter — UX/UI Designer",
  description:
    "Portfolio of Emily Carter, a UX/UI designer with 7+ years of experience turning complex ideas into simple, intuitive digital products.",
};

export const viewport = {
  themeColor: "#2b6fd0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
