import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedSnap – Track Pills by Taking Photos",
  description: "Computer vision app that identifies pills from photos and logs medication adherence automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d13b179a-1623-48d2-a664-ba89d55d7826"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
