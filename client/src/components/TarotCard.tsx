import { useState } from 'react';
import { motion } from 'framer-motion';
import cardBackImage from '@assets/generated_images/Mystical_purple_tarot_card_back_c58a1c68.png';

interface TarotCardProps {
  id: number;
  name?: string;
  image?: string;
  isFlipped: boolean;
  isDisabled: boolean;
  onFlip: () => void;
}

export default function TarotCard({
  id,
  name,
  image,
  isFlipped,
  isDisabled,
  onFlip,
}: TarotCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="perspective-1000"
      onMouseEnter={() => !isDisabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={`relative w-32 h-48 md:w-40 md:h-60 cursor-pointer ${
          isDisabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isFlipped ? 180 : 0,
          y: !isDisabled && isHovered && !isFlipped ? -8 : 0,
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        onClick={!isDisabled ? onFlip : undefined}
        data-testid={`card-${id}`}
      >
        <div
          className="absolute inset-0 rounded-md overflow-hidden shadow-lg"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
          }}
        >
          <img
            src={cardBackImage}
            alt="Card back"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 border-2 border-ring/40 rounded-md" />
          {!isDisabled && !isFlipped && (
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent animate-pulse-glow" />
          )}
        </div>

        <div
          className="absolute inset-0 rounded-md overflow-hidden shadow-lg bg-card"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {image && (
            <img
              src={image}
              alt={name || 'Tarot card'}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 border-2 border-ring/60 rounded-md" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 to-transparent p-3">
            <p className="text-xs md:text-sm font-display font-semibold text-ring text-center">
              {name}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
