import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QatarAirwaysTravels | Seamless Flights to Qatar & Beyond",
  description: "Book verified routes directly from Lagos and Abuja. Flexible Naira & card payments, fast e-ticketing, and dedicated visa support.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon", type: "image/png" },
    ],
    apple: "/apple-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.className} bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
