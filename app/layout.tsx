import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/providers/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bubble Free-For-All | The Ultimate Bubble Competition",
  description:
    "Compete in the most creative bubble-blowing showdown of the year. Submit your best bubble creation and win amazing prizes.",
  openGraph: {
    title: "Bubble Free-For-All | The Ultimate Bubble Competition",
    description:
      "Compete in the most creative bubble-blowing showdown of the year.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
