import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sparkles, Moon, Star } from 'lucide-react';
import StarfieldBackground from '@/components/StarfieldBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen relative">
      <StarfieldBackground />
      <Header />
      
      <main className="relative z-10 pt-20">
        <section className="min-h-[85vh] flex items-center justify-center px-4">
          <div className="container mx-auto text-center space-y-8 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex justify-center gap-4 mb-6">
                <Moon className="w-8 h-8 text-ring animate-float" />
                <Sparkles className="w-10 h-10 text-ring animate-float" style={{ animationDelay: '1s' }} />
                <Star className="w-8 h-8 text-ring animate-float" style={{ animationDelay: '2s' }} />
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold text-ring leading-tight">
                Oráculo do Destino
              </h1>

              <p className="text-xl md:text-2xl font-serif text-foreground/90 max-w-2xl mx-auto leading-relaxed">
                Desvende os mistérios do universo através das cartas sagradas do tarô. 
                Deixe que o oráculo ilumine seu caminho e revele seu destino.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Button
                size="lg"
                onClick={() => setLocation('/pagamento')}
                className="bg-ring text-black hover:bg-ring/90 text-lg px-10 py-6 rounded-full font-semibold shadow-lg shadow-ring/30 hover:shadow-ring/50 transition-all"
                data-testid="button-start-reading"
              >
                <Sparkles className="mr-2 w-5 h-5" />
                Iniciar Leitura de Tarô
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="pt-12"
            >
              <p className="text-sm text-muted-foreground font-serif italic">
                "O futuro pertence àqueles que acreditam na beleza de seus sonhos"
              </p>
            </motion.div>
          </div>
        </section>

        <section id="como-funciona" className="py-16 md:py-24 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-ring">
                Como Funciona
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-card border border-ring/30 rounded-xl p-8 space-y-4 hover-elevate transition-all">
                  <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-ring">1</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    Faça o Pagamento
                  </h3>
                  <p className="text-muted-foreground font-serif">
                    Confirme seu acesso através de um pagamento simbólico via Pix
                  </p>
                </div>

                <div className="bg-card border border-ring/30 rounded-xl p-8 space-y-4 hover-elevate transition-all">
                  <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-ring">2</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    Escolha 3 Cartas
                  </h3>
                  <p className="text-muted-foreground font-serif">
                    Conecte-se com sua intuição e selecione três cartas místicas
                  </p>
                </div>

                <div className="bg-card border border-ring/30 rounded-xl p-8 space-y-4 hover-elevate transition-all">
                  <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-ring">3</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    Receba Sua Leitura
                  </h3>
                  <p className="text-muted-foreground font-serif">
                    Ouça a interpretação mística de cada carta revelada
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
