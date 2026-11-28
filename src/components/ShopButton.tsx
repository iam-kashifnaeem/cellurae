import { ShoppingBag } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ShopButtonProps {
  variant?: "nav" | "mobile" | "cta";
  className?: string;
}

const notify = () =>
  toast({
    title: "Shop",
    description: "Our online wellness shop is not open yet. Contact our team for current wellness resources.",
  });

const ShopButton = ({ variant = "nav", className = "" }: ShopButtonProps) => {
  if (variant === "cta") {
    return (
      <button
        type="button"
        onClick={notify}
        className={`inline-flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground px-6 py-3.5 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 glow-gold ${className}`}
      >
        <ShoppingBag size={14} /> Shop
      </button>
    );
  }

  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={notify}
        className={`flex items-center gap-2 font-body text-base tracking-widest uppercase text-primary py-3 ${className}`}
      >
        <ShoppingBag size={16} /> Shop
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={notify}
      className={`inline-flex items-center gap-1.5 border border-primary/40 text-primary px-3 py-1.5 rounded-sm font-body text-[11px] lg:text-xs tracking-widest uppercase hover:bg-primary/10 transition-colors whitespace-nowrap ${className}`}
    >
      <ShoppingBag size={13} /> Shop
    </button>
  );
};

export default ShopButton;
