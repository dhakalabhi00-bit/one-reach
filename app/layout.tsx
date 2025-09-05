import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import { Roboto } from 'next/font/google';
import VoiceButton from "./components/VoiceButton";

const roboto = Roboto({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: "OneReach",
  description: "Get assistance whenever you need it",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased`}
      >
        <Navbar />

        {children}

        <VoiceButton />
      </body>
    </html>
  );
}
