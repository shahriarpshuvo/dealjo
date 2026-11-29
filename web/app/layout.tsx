import type { Metadata } from "next";
import { Cookie, LINE_Seed_JP } from "next/font/google";
import "./globals.css";

const seed = LINE_Seed_JP({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  style: ["normal"],
  variable: "--font-seed",
  display: "swap",
});

const cookie = Cookie({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-cookie",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DealJo, the Repeat Demand Engine for local shops",
  description:
    "DealJo is the Repeat Demand Engine for local shops. It connects to the till you already use, learns how often each customer visits, and brings them back the moment they start to drift.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${seed.variable} ${cookie.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans font-normal text-ink">
        {children}
      </body>
    </html>
  );
}
