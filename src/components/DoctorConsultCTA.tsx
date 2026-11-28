import { Link } from "react-router-dom";

interface Props {
  variant?: "dark" | "light";
  align?: "center" | "start";
  className?: string;
}

const DoctorConsultCTA = ({ variant = "dark", align = "center", className = "" }: Props) => {
  const muted = variant === "light" ? "light-section-text-muted" : "text-foreground/50";
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-3 mt-4 ${alignCls} ${className}`}>
      <Link
        to="/booking"
        className="inline-flex items-center gap-2 text-primary hover:text-gold-light font-body text-[11px] sm:text-xs tracking-[0.2em] uppercase border-b border-primary/40 hover:border-primary pb-1 transition-colors"
      >
        Book a Consultation
      </Link>
      <p className={`${muted} font-body text-[11px] sm:text-xs italic max-w-md leading-relaxed`}>
        Looking for personal guidance? Our team is available for one-on-one wellness consultations.
      </p>
    </div>
  );
};

export default DoctorConsultCTA;
