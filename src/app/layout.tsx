import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VYRA | Cinema, reimagined",
  description:
    "Explore VYRA’s vision for a virtual cinema and try different lighting moods in the Cinema 3D concept preview.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
