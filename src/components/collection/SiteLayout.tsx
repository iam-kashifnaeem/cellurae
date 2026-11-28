import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import BrandServicesBand from "@/components/BrandServicesBand";
import PageHeader from "@/components/health/PageHeader";
import SEO from "@/components/SEO";
export default function SiteLayout({ title, intro, eyebrow, path, children, backTo = "/", image, imageAlt }: { title: string; intro?: string; eyebrow: string; path: string; children: ReactNode; backTo?: string; image?: string; imageAlt?: string }) {
  return <div className="min-h-screen bg-background"><SEO title={`${title} | CELLURAE HEALTH`} description={intro ?? title} path={path} /><Navbar /><main><PageHeader title={title} intro={intro} eyebrow={eyebrow} backTo={backTo} crumbs={[{ label: "Home", to: "/" }, { label: eyebrow }]} image={image} imageAlt={imageAlt} />{children}</main><BrandServicesBand /><ContactFooter /></div>;
}
