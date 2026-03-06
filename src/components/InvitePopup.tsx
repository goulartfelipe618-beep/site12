import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export const InvitePopup = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, delay: 1.5 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-background/70 backdrop-blur-sm"
        onClick={() => setVisible(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 1.7 }}
          className="noir-card p-10 md:p-14 max-w-md mx-6 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-6 h-6 border border-foreground/30 rotate-45 mb-8 flex items-center justify-center">
            <span className="block w-1.5 h-1.5 bg-foreground" />
          </div>
          <h3 className="text-4xl text-foreground mb-3" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            Obsidian Transfer
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            Segurança máxima, clima controlado e a precisão que você espera em cada trajeto.
          </p>
          <button onClick={() => setVisible(false)} className="noir-btn w-full">
            Acessar
          </button>
          <button onClick={() => setVisible(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
