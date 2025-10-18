import { Sparkles } from 'lucide-react';
import { Link } from 'wouter';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-ring/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-3 cursor-pointer hover-elevate active-elevate-2 px-4 py-2 rounded-md transition-all">
              <Sparkles className="w-6 h-6 text-ring" />
              <h1 className="text-2xl font-display font-bold text-ring">
                Oráculo do Destino
              </h1>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" data-testid="link-nav-home">
              <span className="text-sm text-foreground hover:text-ring transition-colors cursor-pointer">
                Início
              </span>
            </Link>
            <a
              href="#como-funciona"
              data-testid="link-how-it-works"
              className="text-sm text-foreground hover:text-ring transition-colors"
            >
              Como Funciona
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
