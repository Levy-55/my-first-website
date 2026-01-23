import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Sidebar from "./components/Sidebar";

export const metadata: Metadata = {
  title: "Credit Analysis Hub",
  description: "MVP foundation for a credit analysis hub."
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-slate-950 px-8 py-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
