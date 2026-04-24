import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "sahil@cloud:~$ portfolio",
  description: "Sahil Singh — Cloud & DevOps Engineer. An immersive terminal-driven portfolio experience.",
  keywords: ["Sahil Singh", "Cloud Engineer", "DevOps", "Portfolio", "Terminal"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
