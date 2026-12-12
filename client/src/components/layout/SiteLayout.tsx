import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { FloatingTools } from "./FloatingTools";
import { Navbar } from "./Navbar";
import { RouteMetadata } from "./RouteMetadata";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <RouteMetadata />
      <Navbar />
      {children}
      <Footer />
      <FloatingTools />
    </>
  );
}
