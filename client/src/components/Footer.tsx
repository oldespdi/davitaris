import { Sparkles, Moon, Star, Eye } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ring/20 bg-gradient-to-b from-background/95 to-card/50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Sparkles className="w-6 h-6 text-ring animate-pulse-glow" />
                <div className="absolute inset-0 blur-lg opacity-50">
                  <Sparkles className="w-6 h-6 text-ring" />
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold text-gradient">
                Oráculo do Destino
              </h3>
            </div>
            <p className="text-sm text-muted-foreground font-serif leading-relaxed">
              Descubra os mistérios do universo através das cartas sagradas do tarô. 
              Deixe que o oráculo ilumine seu caminho e revele seu verdadeiro destino.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-serif">
              <Eye className="w-4 h-4 text-ring" />
              <span>Conexão espiritual garantida</span>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Moon className="w-5 h-5 text-ring" />
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  data-testid="link-terms" 
                  className="text-sm text-muted-foreground hover:text-ring transition-colors font-serif flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-ring/50 group-hover:bg-ring transition-colors" />
                  Termos de Uso
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  data-testid="link-privacy" 
                  className="text-sm text-muted-foreground hover:text-ring transition-colors font-serif flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-ring/50 group-hover:bg-ring transition-colors" />
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  data-testid="link-faq" 
                  className="text-sm text-muted-foreground hover:text-ring transition-colors font-serif flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-ring/50 group-hover:bg-ring transition-colors" />
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Star className="w-5 h-5 text-ring" />
              Conecte-se
            </h4>
            <div className="flex gap-4">
              <button
                data-testid="button-social-moon"
                className="p-4 rounded-xl bg-card/50 border border-ring/20 hover-elevate active-elevate-2 transition-all group mystical-border"
              >
                <Moon className="w-5 h-5 text-ring group-hover:scale-110 transition-transform" />
              </button>
              <button
                data-testid="button-social-star"
                className="p-4 rounded-xl bg-card/50 border border-ring/20 hover-elevate active-elevate-2 transition-all group mystical-border"
              >
                <Star className="w-5 h-5 text-ring group-hover:scale-110 transition-transform" />
              </button>
              <button
                data-testid="button-social-sparkles"
                className="p-4 rounded-xl bg-card/50 border border-ring/20 hover-elevate active-elevate-2 transition-all group mystical-border"
              >
                <Sparkles className="w-5 h-5 text-ring group-hover:scale-110 transition-transform" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground font-serif italic">
              Siga-nos para receber energias positivas diariamente
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ring/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-center text-muted-foreground font-serif">
              © {new Date().getFullYear()} Oráculo do Destino. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-serif">
              <Sparkles className="w-3 h-3 text-ring" />
              <span>Feito com magia e tecnologia</span>
              <Sparkles className="w-3 h-3 text-ring" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
