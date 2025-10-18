import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Copy, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import StarfieldBackground from '@/components/StarfieldBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Payment() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const pixCode = "00020126580014br.gov.bcb.pix0136a1b2c3d4-e5f6-7890-abcd-ef1234567890";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCode);
    toast({
      title: "Código Pix copiado!",
      description: "Cole no aplicativo do seu banco para pagar.",
    });
  };

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      toast({
        title: "Pagamento confirmado!",
        description: "Redirecionando para sua leitura...",
      });
      setTimeout(() => {
        setLocation('/leitura');
      }, 1000);
    }, 1500);
  };

  return (
    <div className="min-h-screen relative">
      <StarfieldBackground />
      <Header />

      <main className="relative z-10 pt-20 min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <Card className="border-ring/30 shadow-xl">
            <CardHeader className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-ring/20 rounded-full flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-ring" />
                </div>
              </div>
              <CardTitle className="text-2xl md:text-3xl font-display text-ring">
                Pagamento via Pix
              </CardTitle>
              <CardDescription className="text-base font-serif">
                Para acessar sua leitura de 3 cartas, faça o pagamento abaixo
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="bg-background/50 rounded-lg p-6 space-y-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Valor:</p>
                  <p className="text-3xl font-display font-bold text-ring">R$ 9,90</p>
                </div>

                <div className="aspect-square bg-white rounded-lg p-4 flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-ring/10 rounded flex items-center justify-center">
                    <p className="text-xs text-center text-muted-foreground font-mono p-4">
                      QR Code Pix<br />
                      (Simulado)
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground text-center">
                    Ou copie o código Pix:
                  </p>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-background rounded border border-border p-2 overflow-hidden">
                      <p className="text-xs font-mono truncate text-muted-foreground">
                        {pixCode}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={handleCopyPix}
                      data-testid="button-copy-pix"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                  className="w-full bg-ring text-black hover:bg-ring/90 font-semibold py-6"
                  data-testid="button-confirm-payment"
                >
                  {isProcessing ? (
                    <>Processando...</>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 w-5 h-5" />
                      Confirmar Pagamento
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground font-serif italic">
                  Este é um pagamento simulado para demonstração
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
