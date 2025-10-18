import { useState } from 'react';
import TarotCard from '../TarotCard';

export default function TarotCardExample() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <TarotCard
        id={1}
        name="O Louco"
        image="https://picsum.photos/seed/fool/300/500"
        isFlipped={isFlipped}
        isDisabled={false}
        onFlip={() => setIsFlipped(!isFlipped)}
      />
    </div>
  );
}
