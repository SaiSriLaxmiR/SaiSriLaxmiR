import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Sri Laxmi Ryakam | Applied AI & Data Science",
  description:
    "Portfolio of Sai Sri Laxmi Ryakam — Applied AI, NLP, data science, recommendation systems, agentic AI and multimodal research.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
