import type { Metadata } from "next";
import "@fontsource/lora/400.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: { default: "Francisco’s Coffee House", template: "%s | Francisco’s Coffee House" },
  description: "Coffee, croissants and rice bowls in Annafunan East, Tuguegarao City.",
  icons: { icon: "/icon.png" },
  robots: { index: false, follow: false },
};

const restoreLights = `try{if(localStorage.getItem("fch-lit")==="1")document.documentElement.classList.add("lit")}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreLights }} /></head>
      <body>
        <Header />
        <main>{children}</main>
        <footer>Concept preview</footer>
      </body>
    </html>
  );
}
