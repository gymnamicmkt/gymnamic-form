import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface OptionButtonProps {
  text: string;
  selected: boolean;
  onClick: () => void;
  index: number;
}

export function OptionButton({ text, selected, onClick, index }: OptionButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        w-full p-4 rounded-xl text-left transition-all duration-300
        border-2 font-medium
        ${
          selected
            ? 'bg-accent/10 border-accent text-foreground shadow-md'
            : 'bg-card border-border hover:border-accent/50 text-foreground'
        }
      `}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex-1">{text}</span>
        {selected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0"
          >
            <Check className="w-4 h-4 text-accent-foreground" />
          </motion.div>
        )}
      </div>
    </motion.button>
  );
}
