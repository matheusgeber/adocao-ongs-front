import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import AppLayout from "@/layouts/AppLayout";
import Loading from "./loading";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adoção ONGs",
  description: "Adoção de animais com ONGs parceiras",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {/* o AppLayout lê a URL (usePathname); com cacheComponents isso precisa de Suspense para o build */}
          <Suspense fallback={<Loading />}>
            <AppLayout>{children}</AppLayout>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
