import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bunny Buddies Play School & Aftercare | Eldorado Park",
  description: "A nurturing early childhood development centre in Eldorado Park, with preschool, school readiness and aftercare programmes.",
  openGraph: {
    title: "Bunny Buddies Play School & Aftercare | Eldorado Park",
    description: "A safe, caring place to learn through play, discover new ideas and grow in confidence.",
    type: "website",
    images: [{ url: "/images/og-placeholder.webp", width: 1200, height: 630, alt: "Bunny Buddies Play School & Aftercare" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
