import { useState, useEffect } from 'react';
import CardMeaning from '../CardMeaning';

export default function CardMeaningExample() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpeaking((prev) => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="max-w-2xl w-full">
        <CardMeaning
          name="O Louco"
          meaning="Novos começos, liberdade e espontaneidade. É hora de dar um salto de fé e abraçar o desconhecido com coragem."
          isSpeaking={isSpeaking}
          index={0}
        />
      </div>
    </div>
  );
}
