import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { CustomCursor } from "@/components/animations/custom-cursor";
import { PageTransition } from "@/components/animations/page-transition";
import { Header } from "@/components/layout/header";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { about } from "@/data/about";
import { pageMetadata, siteUrl } from "@/lib/site";
import "./globals.css";

const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin"] });

export const metadata: Metadata = {
  ...pageMetadata(about.role, about.introduction, "/"),
  metadataBase: new URL(siteUrl),
  title: { default: `${about.name} – ${about.role}`, template: `%s – ${about.name}` },
};

export const viewport: Viewport = { themeColor: "#fcfcfc" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${host.variable} antialiased`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{clip-path:none!important;opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-2 left-2 z-100 -translate-y-20 bg-ink px-4 py-3 text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        <PageTransition
          chrome={
            <>
              <Header />
              <CartDrawer />
              <CustomCursor />
            </>
          }
        >
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
