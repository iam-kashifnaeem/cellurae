import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import JoinCommunityModal from "@/components/JoinCommunityModal";

const CommunityBanner = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="px-5 sm:px-6 pb-12 sm:pb-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-sm p-6 sm:p-8 overflow-hidden">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div className="mx-auto sm:mx-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary/10 border border-primary/20 shrink-0">
                <Users size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary/70 mb-1.5">
                  Private Membership
                </p>
                <p className="text-foreground/80 font-body text-sm sm:text-base leading-relaxed">
                  Join our private weight loss community.
                </p>
              </div>
            </div>

            <JoinCommunityModal>
              {(open) => (
                <button
                  onClick={open}
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground px-6 py-3 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold w-full sm:w-auto"
                >
                  Join Now <ArrowRight size={14} />
                </button>
              )}
            </JoinCommunityModal>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default CommunityBanner;
