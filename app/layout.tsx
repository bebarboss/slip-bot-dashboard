import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { RecentActivityCard } from "@/components/RecentActivityCard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextAdmin Dashboard",
  description: "Light, friendly dashboard starter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        <div className="flex min-h-screen flex-col">
          <TopNav />
          <div className="flex flex-1 bg-slate-50">
            <Sidebar />
            <main className="flex flex-1 gap-6 px-6 py-6 md:px-8">
              <section className="flex-1">{children}</section>
              <aside className="hidden w-full max-w-sm md:block">
                <RecentActivityCard />
              </aside>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
