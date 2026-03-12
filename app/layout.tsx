import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cupel — Professional Competence Provenance",
  description:
    "An open framework for tracing professional competence. Connecting credentials, assessments, outcomes, and reputation into a shared trust layer.",
  openGraph: {
    title: "Cupel — Professional Competence Provenance",
    description:
      "An open framework for tracing professional competence. Connecting credentials, assessments, outcomes, and reputation into a shared trust layer.",
    url: "https://cupel.foundation",
    siteName: "Cupel",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
