import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export interface Crumb {
  label: string;
  to?: string;
}

interface BackNavProps {
  /** Where to go when there is no internal history to return to. */
  fallback: string;
  /** Optional breadcrumb trail for pages more than one level deep. */
  crumbs?: Crumb[];
  /** Use light styling when placed on a dark plum band. */
  tone?: "dark" | "light";
  className?: string;
}

const BackNav = ({ fallback, crumbs, tone = "dark", className = "" }: BackNavProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    const hasInternalHistory =
      typeof window !== "undefined" &&
      window.history.length > 1 &&
      (location.key !== "default" || document.referrer.includes(window.location.host));

    if (hasInternalHistory) navigate(-1);
    else navigate(fallback);
  };

  const text = tone === "light" ? "text-plum-foreground/80" : "text-foreground/70";
  const hover = tone === "light" ? "hover:text-gold-light" : "hover:text-primary";

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      <button
        type="button"
        onClick={handleBack}
        aria-label="Go back to the previous page"
        className={`inline-flex items-center gap-2 rounded-full border border-primary/25 px-4 py-2 font-body text-[11px] uppercase tracking-[0.18em] transition-colors ${text} ${hover} hover:border-primary/60`}
      >
        <ArrowLeft size={14} className="shrink-0" />
        Back
      </button>

      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className={`flex flex-wrap items-center gap-1.5 font-body text-[10px] uppercase tracking-[0.16em] ${text}`}>
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {c.to ? (
                  <Link to={c.to} className={`transition-colors ${hover}`}>
                    {c.label}
                  </Link>
                ) : (
                  <span className="opacity-70">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden="true" className="opacity-40">/</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
};

export default BackNav;
