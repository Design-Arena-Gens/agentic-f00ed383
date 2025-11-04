import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pledg - Bitcoin-Backed INR Lending Platform",
  description: "India's first fully compliant Bitcoin-backed INR lending platform. Access instant liquidity without selling your Bitcoin.",
  keywords: "Bitcoin lending, crypto loans, Bitcoin collateral, INR loans, RBI compliant, NBFC, crypto lending India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
