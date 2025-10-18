import { Sparkles, Moon, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ring/20 bg-background/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-ring" />
              <h3 className="font-display text-lg font-semibold text-ring">
                Oráculo do Destino
              </h3>
            </div>
            <p className="text-sm text-muted-foreground font-serif leading-relaxed">
              Descubra os mistérios do universo através das cartas sagradas do tarô. 
              Deixe que o oráculo ilumine seu caminho.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-base font-semibold text-foreground">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" data-testid="link-terms" className="text-sm text-muted-foreground hover:text-ring transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" data-testid="link-privacy" className="text-sm text-muted-foreground hover:text-ring transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" data-testid="link-faq" className="text-sm text-muted-foreground hover:text-ring transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-base font-semibold text-foreground">
              Conecte-se
            </h4>
            <div className="flex gap-4">
              <button
                data-testid="button-social-moon"
                className="p-3 rounded-full bg-card border border-card-border hover-elevate active-elevate-2 transition-all"
              >
                <Moon className="w-5 h-5 text-ring" />
              </button>
              <button
                data-testid="button-social-star"
                className="p-3 rounded-full bg-card border border-card-border hover-elevate active-elevate-2 transition-all"
              >
                <Star className="w-5 h-5 text-ring" />
              </button>
              <button
                data-testid="button-social-sparkles"
                className="p-3 rounded-full bg-card border border-card-border hover-elevate active-elevate-2 transition-all"
              >
                <Sparkles className="w-5 h-5 text-ring" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ring/20">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Oráculo do Destino. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
