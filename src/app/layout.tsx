import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: "EDPGEDS - Enterprise Data Platform",
  description: "Enterprise Data Platform, GIS and Executive Dashboard System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="flex h-screen overflow-hidden bg-zinc-50">
          <Sidebar />
          <main className="flex-1 overflow-y-auto ml-72">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
