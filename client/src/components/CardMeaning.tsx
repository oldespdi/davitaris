import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';

interface CardMeaningProps {
  name: string;
  meaning: string;
  isSpeaking: boolean;
  index: number;
}

export default function CardMeaning({
  name,
  meaning,
  isSpeaking,
  index,
}: CardMeaningProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.3, duration: 0.5 }}
      className="bg-card border border-ring/30 rounded-xl p-6 space-y-3"
      data-testid={`meaning-${index}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl md:text-2xl font-display font-semibold text-ring">
          {name}
        </h3>
        {isSpeaking && (
          <Volume2 className="w-5 h-5 text-ring animate-glow" data-testid={`speaking-indicator-${index}`} />
        )}
      </div>
      <p className="text-base md:text-lg font-serif leading-relaxed text-foreground">
        {meaning}
      </p>
    </motion.div>
  );
}
