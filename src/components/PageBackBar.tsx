import BackNav, { type Crumb } from "@/components/BackNav";

interface PageBackBarProps {
  fallback: string;
  crumbs?: Crumb[];
}

/** Sits directly beneath the main header on inner pages. */
const PageBackBar = ({ fallback, crumbs }: PageBackBarProps) => (
  <div className="relative z-20 px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
    <div className="mx-auto max-w-6xl">
      <BackNav fallback={fallback} crumbs={crumbs} />
    </div>
  </div>
);

export default PageBackBar;
