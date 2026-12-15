import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { ua } from "@/content/ua";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: ua.meta.title,
  description: ua.meta.description,
  icons: {
    icon: ua.brand.logo,
  },
  openGraph: {
    title: ua.meta.title,
    description: ua.meta.description,
    images: [ua.brand.logo],
  },
};

export const viewport: Viewport = {
  themeColor: ua.meta.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={ua.meta.lang}
      className={montserrat.variable}
    >
      <body>{children}</body>
    </html>
  );
}
