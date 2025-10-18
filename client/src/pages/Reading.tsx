import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { useLocation } from 'wouter';
import StarfieldBackground from '@/components/StarfieldBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TarotCard from '@/components/TarotCard';
import CardMeaning from '@/components/CardMeaning';
import { tarotCards, type TarotCard as TarotCardType } from '@/data/tarotCards';

export default function Reading() {
  const [, setLocation] = useLocation();
  const [shuffledCards, setShuffledCards] = useState<TarotCardType[]>([]);
  const [selectedCards, setSelectedCards] = useState<TarotCardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<Set<number>>(new Set());
  const [currentSpeakingIndex, setCurrentSpeakingIndex] = useState<number>(-1);
  const [isShuffling, setIsShuffling] = useState(true);

  useEffect(() => {
    const shuffled = [...tarotCards].sort(() => Math.random() - 0.5).slice(0, 5);
    setShuffledCards(shuffled);
    
    setTimeout(() => {
      setIsShuffling(false);
    }, 1500);
  }, []);

  const handleCardFlip = (index: number) => {
    if (selectedCards.length >= 3 || flippedIndices.has(index)) return;

    const newFlipped = new Set(flippedIndices);
    newFlipped.add(index);
    setFlippedIndices(newFlipped);
    setSelectedCards([...selectedCards, shuffledCards[index]]);
  };

  useEffect(() => {
    if (selectedCards.length === 0) return;

    const speakCard = (index: number) => {
      if (index >= selectedCards.length) {
        setCurrentSpeakingIndex(-1);
        return;
      }

      setCurrentSpeakingIndex(index);
      const card = selectedCards[index];
      const utterance = new SpeechSynthesisUtterance(
        `${card.name}. ${card.meaning}`
      );
      utterance.lang = 'pt-BR';
      utterance.rate = 0.9;
      
      utterance.onend = () => {
        setTimeout(() => {
          speakCard(index + 1);
        }, 1000);
      };

      speechSynthesis.speak(utterance);
    };

    if (selectedCards.length === 3 && currentSpeakingIndex === -1) {
      setTimeout(() => {
        speakCard(0);
      }, 500);
    }

    return () => {
      speechSynthesis.cancel();
    };
  }, [selectedCards, currentSpeakingIndex]);

  const handleReset = () => {
    speechSynthesis.cancel();
    setLocation('/');
  };

  return (
    <div className="min-h-screen relative">
      <StarfieldBackground />
      <Header />

      <main className="relative z-10 pt-20 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 py-12"
          >
            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl font-display font-bold text-ring">
                Sua Leitura de Tarô
              </h1>
              <p className="text-lg md:text-xl font-serif text-foreground/90 max-w-2xl mx-auto">
                {selectedCards.length < 3
                  ? `Escolha ${3 - selectedCards.length} ${3 - selectedCards.length === 1 ? 'carta' : 'cartas'} para revelar seu destino`
                  : 'Suas cartas foram reveladas. Ouça atentamente sua leitura.'}
              </p>
            </div>

            {isShuffling && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-ring font-serif italic"
              >
                Embaralhando as cartas místicas...
              </motion.p>
            )}

            <div className="flex flex-wrap justify-center gap-4 md:gap-6 py-8">
              {shuffledCards.map((card, index) => (
                <TarotCard
                  key={index}
                  id={index}
                  name={card.name}
                  image={card.image}
                  isFlipped={flippedIndices.has(index)}
                  isDisabled={selectedCards.length >= 3 && !flippedIndices.has(index)}
                  onFlip={() => handleCardFlip(index)}
                />
              ))}
            </div>

            {selectedCards.length > 0 && (
              <div className="space-y-6 max-w-3xl mx-auto pt-8">
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-ring">
                  Significados das Cartas
                </h2>
                {selectedCards.map((card, index) => (
                  <CardMeaning
                    key={card.id}
                    name={card.name}
                    meaning={card.meaning}
                    isSpeaking={currentSpeakingIndex === index}
                    index={index}
                  />
                ))}
              </div>
            )}

            {selectedCards.length === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="pt-8"
              >
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleReset}
                  className="border-ring text-ring hover:bg-ring/10"
                  data-testid="button-new-reading"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Nova Leitura
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
