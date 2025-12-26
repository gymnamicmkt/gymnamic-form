import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { User, Sparkles, AlertCircle } from 'lucide-react';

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
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4"
          >
            <div className="bg-card rounded-2xl shadow-2xl p-8 border-2 border-[#FF6B35] relative">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFB84D] flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-3">
                  Espera! 🎁
                </h3>
                <p className="text-lg text-foreground/90 mb-4">
                  Você está a <strong>um clique</strong> de transformar seus treinos em 2026.
                </p>
                <div className="bg-[#FF6B35]/10 rounded-lg p-4 mb-4 border border-[#FF6B35]/30">
                  <p className="text-sm text-muted-foreground mb-2">
                    💡 <strong>Lembre-se:</strong>
                  </p>
                  <ul className="text-sm text-left space-y-2 text-foreground/80">
                    <li>✅ Treinos científicos personalizados</li>
                    <li>✅ Flexibilidade total na academia</li>
                    <li>✅ Acompanhamento automático de evolução</li>
                    <li>✅ Apenas R$ 9,90/mês (80% OFF)</li>
                  </ul>
                </div>
                <p className="text-sm text-[#FF6B35] font-semibold">
                  ⚠️ Esta oferta expira em minutos!
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  size="lg"
                  onClick={onAccept}
                  className="w-full text-lg h-14 bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF8E53] hover:to-[#FF6B35] text-white font-semibold shadow-lg"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Sim, quero garantir minha vaga!
                </Button>
                <button
                  onClick={onClose}
                  className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  Não, prefiro continuar pagando mais caro
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
