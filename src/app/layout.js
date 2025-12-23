import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Trillionaire | $TRILLION Meme Coin",
  description: "Join the Trillionaire movement - the meme coin inspired by Elon Musk's vision. To Mars and beyond! 🚀",
  keywords: "Trillionaire, TRILLION, meme coin, crypto, Elon Musk, cryptocurrency",
  openGraph: {
    title: "Trillionaire | $TRILLION Meme Coin",
    description: "Join the Trillionaire movement - the meme coin inspired by Elon Musk's vision. To Mars and beyond! 🚀",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trillionaire | $TRILLION Meme Coin",
    description: "Join the Trillionaire movement - the meme coin inspired by Elon Musk's vision. To Mars and beyond! 🚀",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
