import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Abhishek Gonula - Full Stack & Blockchain Developer",
  description: "Professional portfolio of Abhishek Gonula, a Full Stack and Blockchain Developer specializing in Node.js, Next.js, Solana, and Rust.",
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
