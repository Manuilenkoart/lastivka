import type { Metadata } from "next";
import { Roboto_Condensed } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

const Oblivion = localFont({
  src: "./fonts/OblivionFutureFree.ttf",
  variable: "--font-oblivion",
  display: "swap",
});

const RobotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lastivka",
  description: "Discover the pleasure of expert cleaning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${Oblivion.variable} ${RobotoCondensed.variable}`}>
        {children}
      </body>
    </html>
  );
}
