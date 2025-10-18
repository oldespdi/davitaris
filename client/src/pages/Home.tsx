import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sparkles, Moon, Star, Eye, Flame, Zap } from 'lucide-react';
import StarfieldBackground from '@/components/StarfieldBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarfieldBackground />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background/80 pointer-events-none" />
      
      <Header />
      
      <main className="relative z-10 pt-20">
        <section className="min-h-[90vh] flex items-center justify-center px-4 relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-[800px] h-[800px] border border-ring/30 rounded-full animate-pulse-glow" />
          </div>

          <div className="container mx-auto text-center space-y-10 max-w-5xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="flex justify-center gap-6 mb-8">
                <motion.div
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Moon className="w-10 h-10 md:w-12 md:h-12 text-ring drop-shadow-[0_0_15px_hsl(var(--ring)/0.5)]" />
                </motion.div>
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, -8, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <Sparkles className="w-14 h-14 md:w-16 md:h-16 text-ring drop-shadow-[0_0_20px_hsl(var(--ring)/0.6)]" />
                </motion.div>
                <motion.div
                  animate={{ 
                    y: [0, -12, 0],
                    rotate: [0, 8, 0]
                  }}
                  transition={{ 
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                >
                  <Star className="w-10 h-10 md:w-12 md:h-12 text-ring drop-shadow-[0_0_15px_hsl(var(--ring)/0.5)]" />
                </motion.div>
              </div>

              <div className="space-y-4">
                <motion.h1 
                  className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gradient leading-tight"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  Oráculo do Destino
                </motion.h1>
                
                <motion.div
                  className="flex items-center justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-ring" />
                  <Eye className="w-5 h-5 text-ring animate-pulse-glow" />
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-ring" />
                </motion.div>
              </div>

              <motion.p 
                className="text-xl md:text-2xl lg:text-3xl font-serif text-foreground/90 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                Desvende os mistérios do universo através das cartas sagradas do tarô. 
                Deixe que o oráculo ilumine seu caminho e revele seu destino.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="pt-6"
            >
              <Button
                size="lg"
                onClick={() => setLocation('/pagamento')}
                className="bg-ring text-black hover:bg-ring/90 text-lg md:text-xl px-12 py-7 rounded-full font-semibold shadow-xl hover:shadow-2xl shadow-ring/40 hover:shadow-ring/60 transition-all transform hover:scale-105 active:scale-95 ethereal-glow"
                data-testid="button-start-reading"
              >
                <Sparkles className="mr-3 w-6 h-6" />
                Iniciar Leitura de Tarô
                <Zap className="ml-3 w-5 h-5" />
              </Button>
              
              <motion.p
                className="mt-4 text-sm text-muted-foreground font-serif"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                Apenas R$ 5,00 • Pagamento via PIX
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="pt-8"
            >
              <p className="text-base text-muted-foreground font-serif italic opacity-80">
                "O futuro pertence àqueles que acreditam na beleza de seus sonhos"
              </p>
            </motion.div>
          </div>
        </section>

        <section id="como-funciona" className="py-20 md:py-32 px-4 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-card/20 to-background/50 pointer-events-none" />
          
          <div className="container mx-auto max-w-6xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-16"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-display font-semibold text-gradient">
                  Como Funciona
                </h2>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-px w-20 bg-gradient-to-r from-transparent to-ring" />
                  <Flame className="w-5 h-5 text-ring animate-pulse-glow" />
                  <div className="h-px w-20 bg-gradient-to-l from-transparent to-ring" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="group"
                >
                  <div className="mystical-border rounded-2xl p-8 md:p-10 space-y-6 hover-elevate transition-all transform hover:scale-105 bg-card/50 backdrop-blur-sm">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-ring/30 to-primary/30 rounded-full flex items-center justify-center ethereal-glow transform group-hover:scale-110 transition-transform">
                      <span className="text-3xl font-display font-bold text-ring drop-shadow-lg">1</span>
                    </div>
                    <h3 className="text-2xl font-display font-semibold text-foreground">
                      Faça o Pagamento
                    </h3>
                    <p className="text-muted-foreground font-serif leading-relaxed text-lg">
                      Confirme seu acesso através de um pagamento simbólico via PIX de apenas R$ 5,00
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="group"
                >
                  <div className="mystical-border rounded-2xl p-8 md:p-10 space-y-6 hover-elevate transition-all transform hover:scale-105 bg-card/50 backdrop-blur-sm">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-ring/30 to-primary/30 rounded-full flex items-center justify-center ethereal-glow transform group-hover:scale-110 transition-transform">
                      <span className="text-3xl font-display font-bold text-ring drop-shadow-lg">2</span>
                    </div>
                    <h3 className="text-2xl font-display font-semibold text-foreground">
                      Escolha 3 Cartas
                    </h3>
                    <p className="text-muted-foreground font-serif leading-relaxed text-lg">
                      Conecte-se com sua intuição e selecione três cartas místicas do oráculo
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="group"
                >
                  <div className="mystical-border rounded-2xl p-8 md:p-10 space-y-6 hover-elevate transition-all transform hover:scale-105 bg-card/50 backdrop-blur-sm">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-ring/30 to-primary/30 rounded-full flex items-center justify-center ethereal-glow transform group-hover:scale-110 transition-transform">
                      <span className="text-3xl font-display font-bold text-ring drop-shadow-lg">3</span>
                    </div>
                    <h3 className="text-2xl font-display font-semibold text-foreground">
                      Receba Sua Leitura
                    </h3>
                    <p className="text-muted-foreground font-serif leading-relaxed text-lg">
                      Ouça a interpretação mística de cada carta revelada pelo oráculo sagrado
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="mystical-border rounded-3xl p-12 md:p-16 space-y-6 bg-card/30 backdrop-blur-sm">
                <Eye className="w-16 h-16 mx-auto text-ring animate-pulse-glow drop-shadow-[0_0_20px_hsl(var(--ring)/0.5)]" />
                <h3 className="text-3xl md:text-4xl font-display font-semibold text-gradient">
                  Pronto para Descobrir Seu Destino?
                </h3>
                <p className="text-lg text-muted-foreground font-serif max-w-2xl mx-auto">
                  Cada carta carrega uma mensagem especial para você. Permita que o universo revele os segredos que seu coração busca.
                </p>
                <Button
                  size="lg"
                  onClick={() => setLocation('/pagamento')}
                  className="bg-ring text-black hover:bg-ring/90 text-lg px-10 py-6 rounded-full font-semibold shadow-xl hover:shadow-2xl shadow-ring/40 hover:shadow-ring/60 transition-all transform hover:scale-105"
                  data-testid="button-cta-bottom"
                >
                  <Sparkles className="mr-2 w-5 h-5" />
                  Começar Agora
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
