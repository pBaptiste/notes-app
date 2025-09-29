import type { Metadata } from "next";
import { Inter, Noto_Serif, Source_Code_Pro } from "next/font/google";
import "../styles/globals.css";
import { getUser } from '@/auth/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import { FontProvider } from '@/contexts/FontContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notes",
  description: "A simple notes application with tags and archiving",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <html lang="en">
      <body
        className={`${interSans.variable} ${notoSerif.variable} ${sourceCodePro.variable} antialiased`}
      >
        <ThemeProvider>
          <FontProvider>
            <div className="flex h-screen bg-white dark:bg-neutral-950">
              <Sidebar />
              <main className="flex-1 flex flex-col overflow-hidden">
                {children}
              </main>
            </div>
          </FontProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
