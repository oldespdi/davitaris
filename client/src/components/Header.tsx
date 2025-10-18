import { Sparkles, Eye } from 'lucide-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-ring/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home">
            <motion.div 
              className="flex items-center gap-3 cursor-pointer hover-elevate active-elevate-2 px-4 py-2 rounded-xl transition-all group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Sparkles className="w-7 h-7 text-ring drop-shadow-[0_0_10px_hsl(var(--ring)/0.4)]" />
              </motion.div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-gradient group-hover:scale-105 transition-transform">
                Oráculo do Destino
              </h1>
            </motion.div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" data-testid="link-nav-home">
              <motion.span 
                className="text-sm font-serif text-foreground/80 hover:text-ring transition-colors cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg hover-elevate"
                whileHover={{ scale: 1.05 }}
              >
                <Eye className="w-4 h-4" />
                Início
              </motion.span>
            </Link>
            <a
              href="#como-funciona"
              data-testid="link-how-it-works"
              className="text-sm font-serif text-foreground/80 hover:text-ring transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover-elevate"
            >
              <Sparkles className="w-4 h-4" />
              Como Funciona
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
