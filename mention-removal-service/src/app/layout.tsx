import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CleanSlate - Remove Your Online Mentions",
  description:
    "Take control of your digital footprint. Find and remove unwanted mentions of yourself from the internet.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
