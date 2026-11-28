import { motion } from "framer-motion";
import { Users } from "lucide-react";
import JoinCommunityModal from "@/components/JoinCommunityModal";

const CommunityFloatingButton = () => {
  return (
    <JoinCommunityModal>
      {(open) => (
        <motion.button
          onClick={open}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg hover:opacity-90 transition-opacity glow-gold group"
          aria-label="Join Our Weight Loss Community"
        >
          <Users size={18} className="shrink-0" />
          <span className="hidden sm:inline font-body text-xs font-bold tracking-widest uppercase">
            Join Our Community
          </span>
        </motion.button>
      )}
    </JoinCommunityModal>
  );
};

export default CommunityFloatingButton;
