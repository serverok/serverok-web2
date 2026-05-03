import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "ServerOK — Linux Server Management & Support",
  description:
    "Expert Linux server administration, malware cleaning, website migration, and cloud infrastructure support. 24/7 monitoring and emergency recovery.",
  openGraph: {
    title: "ServerOK — Linux Server Management & Support",
    description:
      "Expert Linux server administration, malware cleaning, website migration, and cloud infrastructure support.",
    images: ["https://serverok.in/wp-content/uploads/2021/01/twitter-card-2.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="https://serverok.in/wp-content/uploads/2026/02/serverok-logo.webp" />
      </head>
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
