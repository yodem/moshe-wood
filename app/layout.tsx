import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moshe Wood - Handcrafted Wood & Epoxy Creations",
  description: "Beautiful, unique pieces that blend natural wood with modern epoxy resin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Redirect to default locale - handled by Next.js routing
  return children;
}