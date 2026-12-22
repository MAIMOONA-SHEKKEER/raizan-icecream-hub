import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Raizan Ice Cream Hub",
  description:
    "Delicious handcrafted ice cream with modern flavors and joyful vibes.",
  metadataBase: new URL("https://raizan-icecream-hub.vercel.app"),
  openGraph: { images: [{ url: "/glaze-story/glaze-ice-cream.png", alt: "GLAZE Ice Cream" }] },
  twitter: { card: "summary_large_image", images: ["/glaze-story/glaze-ice-cream.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
