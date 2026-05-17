import { Lock } from "lucide-react";
import { motion } from "framer-motion";

export const LockedOverlay = ({
  onUnlock,
  label = "Pay ₹49 to unlock",
}: {
  onUnlock?: () => void;
  label?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-20 flex items-center justify-center backdrop-blur-md bg-black/55 cursor-pointer"
      onClick={onUnlock}
    >
      <div className="flex flex-col items-center gap-2 text-center px-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-fuchsia-500/30 to-cyan-500/30 border border-white/15 flex items-center justify-center">
          <Lock className="w-5 h-5 text-white" />
        </div>
        <div className="text-sm font-bold text-white">Locked</div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onUnlock?.();
          }}
          className="mt-1 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white"
        >
          {label}
        </button>
      </div>
    </motion.div>
  );
};

export default LockedOverlay;
