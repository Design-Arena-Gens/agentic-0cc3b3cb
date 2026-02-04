import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MahaVastu Delivery Brief",
  description:
    "End-to-end execution prompt for the MahaVastu experience across web, mobile, AR, and commerce touchpoints.",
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
