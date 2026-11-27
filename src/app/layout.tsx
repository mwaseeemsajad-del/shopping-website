import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartHydrator } from "@/components/layout/CartButton";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Anais | Shop Online, Deals Every Day",
    template: "%s | Anais",
  },
  description:
    "Anais online store: flash deals, free shipping vouchers and thousands of products across every category.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-xs bg-white px-4 py-2 text-brand-strong focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Header />
        <div id="main" className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <CartHydrator />
      </body>
    </html>
  );
}
