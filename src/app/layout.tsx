import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K-5 Physical Education Curriculum",
  description: "Full-stack K-5 PE Curriculum platform aligned with SHAPE America standards. Interactive units, activities, lesson plans, safety, and reward systems for elementary physical education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
