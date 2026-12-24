import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "The Wedding of Lathifa & Arif",
  description:
    "Undangan pernikahan Lathifa & Arif — Selasa, 16 Maret 2027, Jl. Supriyadi, RT 10, RW O2, Ds. Margoagung, Kec Sumberrejo, Kab Bojonegoro, Jawa Timur",
  keywords: ["undangan pernikahan", "wedding invitation", "Lathifa & Arif"],
  openGraph: {
    title: "The Wedding of Lathifa & Arif",
    description:
      "Undangan pernikahan Lathifa & Arif — Selasa, 16 Maret 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#9d5c63",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
