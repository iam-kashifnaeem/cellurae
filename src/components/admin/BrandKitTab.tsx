import { Download, FileText, Image as ImageIcon, Palette, Type } from "lucide-react";

const ZIP = "/brand-kit/CelluRae-Brand-Kit.zip";
const PDF = "/brand-kit/CelluRae-Brand-Kit.pdf";
const COLORS_TXT = "/brand-kit/colors.txt";
const COLORS_JSON = "/brand-kit/colors.json";
const FONTS_TXT = "/brand-kit/fonts.txt";
const README = "/brand-kit/README.txt";

const LOGOS: { file: string; label: string; desc: string }[] = [
  { file: "cellurae-primary-logo.png", label: "Primary logo (PNG)", desc: "Full logo — gold crescent & DNA emblem, plum wordmark, transparent background" },
  { file: "cellurae-primary-logo.jpg", label: "Primary logo (JPG)", desc: "Same as above, on white, JPG format" },
  { file: "cellurae-mark.png", label: "Emblem only (PNG)", desc: "Gold crescent & DNA emblem, transparent background" },
  { file: "cellurae-icon-512.png", label: "Icon — 512px", desc: "App icon / profile picture" },
  { file: "cellurae-icon-192.png", label: "Icon — 192px", desc: "PWA / Android icon" },
  { file: "cellurae-icon-64.png", label: "Icon — 64px", desc: "Small UI icon" },
  { file: "favicon.ico", label: "Favicon", desc: "Browser tab icon" },
  { file: "cellurae-social-square-1080.jpg", label: "Social — Square 1080×1080", desc: "Instagram / Facebook post or profile" },
  { file: "cellurae-social-story-1080x1920.jpg", label: "Social — Story 1080×1920", desc: "Instagram / TikTok story" },
];

const dl = (href: string) => ({ href, download: "" as const });

export default function BrandKitTab() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl text-foreground">Brand Kit</h2>
        <p className="text-foreground/50 text-sm font-body mt-1 max-w-2xl">
          Official CelluRae brand assets — share with your VA, designers, and partners. Everything below is downloadable.
        </p>
      </div>

      {/* Big download */}
      <div className="rounded-lg border border-primary/30 bg-gradient-card p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h3 className="font-display text-xl text-foreground">Complete Brand Kit (ZIP)</h3>
          <p className="text-foreground/50 text-sm mt-1">PDF guidelines + all logos + color & font reference files. ~7 MB.</p>
        </div>
        <a {...dl(ZIP)} className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground font-body font-medium px-5 py-3 rounded hover:opacity-90 transition">
          <Download size={16} /> Download ZIP
        </a>
      </div>

      {/* Quick downloads */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { href: PDF, icon: FileText, label: "Brand Kit PDF" },
          { href: COLORS_TXT, icon: Palette, label: "Colors (.txt)" },
          { href: COLORS_JSON, icon: Palette, label: "Colors (.json)" },
          { href: FONTS_TXT, icon: Type, label: "Fonts (.txt)" },
        ].map(({ href, icon: Icon, label }) => (
          <a key={href} {...dl(href)} className="flex items-center gap-3 rounded border border-border/50 bg-card/50 px-4 py-3 hover:border-primary/50 hover:bg-card transition">
            <Icon size={16} className="text-primary shrink-0" />
            <span className="text-sm text-foreground">{label}</span>
            <Download size={14} className="ml-auto text-foreground/40" />
          </a>
        ))}
      </div>

      {/* Logo files */}
      <div>
        <h3 className="font-display text-lg text-foreground flex items-center gap-2 mb-3">
          <ImageIcon size={16} className="text-primary" /> Logo files
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LOGOS.map((l) => (
            <a
              key={l.file}
              {...dl(`/brand-kit/logos/${l.file}`)}
              className="group rounded border border-border/50 bg-card/40 hover:bg-card hover:border-primary/40 transition overflow-hidden"
            >
              <div className="aspect-[16/9] bg-[#0B0B0D] flex items-center justify-center overflow-hidden">
                {l.file.endsWith(".ico") ? (
                  <img src={`/brand-kit/logos/${l.file}`} alt={l.label} className="w-12 h-12 object-contain" />
                ) : (
                  <img src={`/brand-kit/logos/${l.file}`} alt={l.label} className="max-h-full max-w-full object-contain" loading="lazy" />
                )}
              </div>
              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-foreground font-medium leading-snug">{l.label}</p>
                  <Download size={14} className="text-foreground/40 group-hover:text-primary shrink-0 mt-0.5" />
                </div>
                <p className="text-xs text-foreground/50 mt-1">{l.desc}</p>
                <p className="text-[10px] text-foreground/30 mt-1 font-mono truncate">{l.file}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <p className="text-xs text-foreground/40 font-body">
        Tip: right-click any item and choose "Save link as…" if your browser previews instead of downloading.
        Direct link to share: <a href={ZIP} className="text-primary underline">/brand-kit/CelluRae-Brand-Kit.zip</a>
      </p>
    </div>
  );
}
