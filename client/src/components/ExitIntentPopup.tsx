import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';

interface ExitIntentPopupProps {
  show: boolean;
  onClose: () => void;
  onAccept: () => void;
}

export function ExitIntentPopup({ show, onClose, onAccept }: ExitIntentPopupProps) {
  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm mx-4"
          >
            <div className="bg-card rounded-xl shadow-2xl p-6 relative">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="text-center pt-2">
                <h3 className="text-xl font-bold mb-2">
                  Espera! 🎁
                </h3>
                <p className="text-base text-foreground/80 mb-6">
                  Você está a um clique de treinar com método científico por <strong>R$ 9,90/mês</strong>.
                </p>

                {/* Actions */}
                <div className="space-y-3">
                  <Button
                    size="lg"
                    onClick={onAccept}
                    className="w-full bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold"
                  >
                    Garantir minha vaga
                  </Button>
                  <button
                    onClick={onClose}
                    className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
