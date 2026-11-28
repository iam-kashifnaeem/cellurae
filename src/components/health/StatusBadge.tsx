import { EcosystemStatus, statusLabel } from "@/data/ecosystem";

const styles: Record<EcosystemStatus, string> = {
  operating: "border-sage/60 text-sage",
  affiliate: "border-accent/50 text-accent",
  developing: "border-primary/50 text-primary",
  planned: "border-muted-foreground/40 text-muted-foreground",
};

const StatusBadge = ({ status }: { status: EcosystemStatus }) => (
  <span
    className={`inline-block border ${styles[status]} rounded-full px-3 py-1 font-body text-[10px] tracking-[0.18em] uppercase`}
  >
    {statusLabel[status]}
  </span>
);

export default StatusBadge;
