import { motion } from 'framer-motion';

interface MicroCopyProps {
  icon: string;
  text: string;
}

export function MicroCopy({ icon, text }: MicroCopyProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-lg"
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">{icon}</span>
        <p className="text-sm font-medium text-foreground leading-relaxed">
          {text}
        </p>
      </div>
    </motion.div>
  );
}
