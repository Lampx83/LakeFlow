import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://lake-flow.vercel.app"),
  title: "LakeFlow — Data Lake pipelines for RAG & AI",
  description:
    "Ingest, process, embed, and semantic search. Python platform for Data Lake, Vector DB, and RAG. Open source, self-hosted.",
  openGraph: {
    url: "https://lake-flow.vercel.app",
    title: "LakeFlow — Data Lake pipelines for RAG & AI",
    description:
      "Ingest, process, embed, and semantic search. Python platform for RAG & AI. Open source.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
        <script src="/le-hoi.js" data-events="noel,tet" defer />
      </body>
    </html>
  );
}
