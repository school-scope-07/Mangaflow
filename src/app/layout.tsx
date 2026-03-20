import "./globals.css";
import type { Metadata } from "next";
import MuiProvider from "@/components/MuiProvider";

export const metadata: Metadata = {
  title: "MangaFlow — AI Manga Creator",
  description: "Turn your story idea into a manga storyboard with AI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MuiProvider>{children}</MuiProvider>
      </body>
    </html>
  );
}
