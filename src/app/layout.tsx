import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "She Makes Movies | Candid Wedding Filmmaker — Belfast, Ireland & Destination",
  description:
    "Dearbhaile — 5.0★ Belfast wedding videographer crafting candid, documentary, Super-8 inspired wedding films across Northern Ireland, Ireland, and Europe.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Manrope:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#D9A760] selection:text-[#0E1512]">
        {children}
      </body>
    </html>
  );
}
