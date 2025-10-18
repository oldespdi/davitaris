import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { RotateCcw, Sparkles, Eye, Moon, Star, Volume2, VolumeX } from 'lucide-react';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import StarfieldBackground from '@/components/StarfieldBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TarotCard from '@/components/TarotCard';
import CardMeaning from '@/components/CardMeaning';
import { type TarotCard as TarotCardType } from '@/data/tarotCards';
import { useToast } from '@/hooks/use-toast';

interface ReadingData {
  sessionId: string;
  selectedCards: TarotCardType[];
  shuffledCards: TarotCardType[];
}

export default function Reading() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const sessionId = useMemo(() => `session-${Date.now()}`, []);
  const [shuffledCards, setShuffledCards] = useState<TarotCardType[]>([]);
  const [selectedCards, setSelectedCards] = useState<TarotCardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<Set<number>>(new Set());
  const [currentSpeakingIndex, setCurrentSpeakingIndex] = useState<number>(-1);
  const [isShuffling, setIsShuffling] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const generateReadingMutation = useMutation<ReadingData>({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/tarot/generate-reading', { sessionId });
      return await response.json();
    },
    onSuccess: (data) => {
      setShuffledCards(data.shuffledCards);
      setTimeout(() => {
        setIsShuffling(false);
      }, 1500);
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao carregar cartas",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const saveReadingMutation = useMutation({
    mutationFn: async (data: { cardIds: string; cardNames: string }) => {
      const response = await apiRequest('POST', '/api/tarot/save-reading', {
        sessionId,
        cardIds: data.cardIds,
        cardNames: data.cardNames,
      });
      return await response.json();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao salvar leitura",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    generateReadingMutation.mutate();
  }, []);

  const handleCardFlip = (index: number) => {
    if (selectedCards.length >= 3 || flippedIndices.has(index)) return;

    const newFlipped = new Set(flippedIndices);
    newFlipped.add(index);
    setFlippedIndices(newFlipped);
    
    const newSelectedCards = [...selectedCards, shuffledCards[index]];
    setSelectedCards(newSelectedCards);

    if (newSelectedCards.length === 3) {
      const cardIds = newSelectedCards.map(c => c.id).join(',');
      const cardNames = newSelectedCards.map(c => c.name).join(',');
      saveReadingMutation.mutate({ cardIds, cardNames });
    }
  };

  useEffect(() => {
    if (selectedCards.length === 0 || isMuted) return;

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
  }, [selectedCards, currentSpeakingIndex, isMuted]);

  const handleReset = () => {
    speechSynthesis.cancel();
    setLocation('/');
  };

  const toggleMute = () => {
    if (!isMuted) {
      speechSynthesis.cancel();
      setCurrentSpeakingIndex(-1);
    }
    setIsMuted(!isMuted);
  };

  if (generateReadingMutation.isPending || isShuffling) {
    return (
      <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <StarfieldBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background/80 pointer-events-none" />
        
        <motion.div 
          className="relative z-10 text-center space-y-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center gap-4">
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <Moon className="w-12 h-12 text-ring drop-shadow-[0_0_20px_hsl(var(--ring)/0.5)]" />
            </motion.div>
            <motion.div
              animate={{ 
                rotate: -360,
                scale: [1, 1.3, 1]
              }}
              transition={{ 
                rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
              }}
            >
              <Sparkles className="w-16 h-16 text-ring drop-shadow-[0_0_25px_hsl(var(--ring)/0.6)]" />
            </motion.div>
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 3.5, repeat: Infinity, ease: "linear" },
                scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
              }}
            >
              <Star className="w-12 h-12 text-ring drop-shadow-[0_0_20px_hsl(var(--ring)/0.5)]" />
            </motion.div>
          </div>
          
          <div className="space-y-4">
            <motion.p 
              className="text-2xl font-display text-gradient font-semibold"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              Preparando as cartas místicas...
            </motion.p>
            <p className="text-sm text-muted-foreground font-serif">
              O oráculo está conectando com as energias universais
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarfieldBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background/80 pointer-events-none" />
      <Header />

      <main className="relative z-10 pt-20 pb-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-10 py-12"
          >
            <div className="space-y-6">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-gradient leading-tight">
                  Sua Leitura de Tarô
                </h1>
              </motion.div>
              
              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-ring" />
                <Eye className="w-6 h-6 text-ring animate-pulse-glow" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-ring" />
              </div>
              
              <p className="text-lg md:text-2xl font-serif text-foreground/90 max-w-3xl mx-auto leading-relaxed">
                {selectedCards.length < 3
                  ? `Conecte-se com sua intuição e escolha ${3 - selectedCards.length} ${3 - selectedCards.length === 1 ? 'carta' : 'cartas'} para revelar seu destino`
                  : 'Suas cartas foram reveladas. O oráculo revela seus segredos.'}
              </p>
              
              {selectedCards.length < 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center justify-center gap-2 text-sm text-muted-foreground font-serif"
                >
                  <Sparkles className="w-4 h-4 text-ring" />
                  <span>{selectedCards.length} de 3 cartas escolhidas</span>
                  <Sparkles className="w-4 h-4 text-ring" />
                </motion.div>
              )}
            </div>

            <motion.div 
              className="flex flex-wrap justify-center gap-6 md:gap-8 py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {shuffledCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: 0.1 * index,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  <TarotCard
                    id={index}
                    name={card.name}
                    image={card.image}
                    isFlipped={flippedIndices.has(index)}
                    isDisabled={selectedCards.length >= 3 && !flippedIndices.has(index)}
                    onFlip={() => handleCardFlip(index)}
                  />
                </motion.div>
              ))}
            </motion.div>

            {selectedCards.length > 0 && (
              <motion.div 
                className="space-y-8 max-w-4xl mx-auto pt-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-4">
                    <h2 className="text-3xl md:text-4xl font-display font-semibold text-gradient">
                      Significados das Cartas
                    </h2>
                    {selectedCards.length === 3 && (
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={toggleMute}
                        className="border-ring/30 hover:bg-ring/10"
                        data-testid="button-toggle-sound"
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5 text-ring" />
                        ) : (
                          <Volume2 className="w-5 h-5 text-ring" />
                        )}
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-center gap-2">
                    <div className="h-px w-20 bg-gradient-to-r from-transparent to-ring" />
                    <Sparkles className="w-4 h-4 text-ring animate-pulse-glow" />
                    <div className="h-px w-20 bg-gradient-to-l from-transparent to-ring" />
                  </div>
                </div>

                <div className="space-y-6">
                  {selectedCards.map((card, index) => (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: 0.2 * index,
                        duration: 0.6
                      }}
                    >
                      <CardMeaning
                        name={card.name}
                        meaning={card.meaning}
                        isSpeaking={currentSpeakingIndex === index}
                        index={index}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {selectedCards.length === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="pt-12 space-y-6"
              >
                <div className="mystical-border rounded-2xl p-8 md:p-12 space-y-6 bg-card/30 backdrop-blur-sm max-w-2xl mx-auto">
                  <Eye className="w-12 h-12 mx-auto text-ring animate-pulse-glow drop-shadow-[0_0_15px_hsl(var(--ring)/0.5)]" />
                  <p className="text-lg md:text-xl font-serif text-foreground/90 leading-relaxed">
                    O oráculo revelou seus caminhos. Que as cartas guiem sua jornada e iluminem seu destino.
                  </p>
                </div>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleReset}
                  className="border-ring/50 text-ring hover:bg-ring/10 px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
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
