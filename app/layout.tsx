import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Bilal | Evolutionary Genomics",
  description:
    "Doctoral researcher in microbial pangenomics, phylogenomics, molecular clocks, astrobiology, and reproducible bioinformatics at Oakland University.",
  keywords: [
    "Muhammad Bilal",
    "microbial pangenomics",
    "phylogenomics",
    "molecular clocks",
    "astrobiology",
    "bioinformatics",
  ],
  icons: {
    icon: "/bilal-mark.png",
    shortcut: "/bilal-mark.png",
  },
  openGraph: {
    type: "website",
    title: "Muhammad Bilal | Evolutionary Genomics",
    description:
      "Doctoral researcher connecting microbial pangenomics, phylogenomics, molecular clocks, astrobiology, and reproducible bioinformatics.",
  },
  twitter: {
    card: "summary",
    title: "Muhammad Bilal | Evolutionary Genomics",
    description:
      "Doctoral researcher connecting microbial pangenomics, phylogenomics, molecular clocks, astrobiology, and reproducible bioinformatics.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
