import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Copy, Smartphone, Loader2, Sparkles, Eye, Zap } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import StarfieldBackground from '@/components/StarfieldBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { apiRequest } from '@/lib/queryClient';

export default function Payment() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const sessionId = useMemo(() => `session-${Date.now()}`, []);
  
  const [pixData, setPixData] = useState<{
    qrCode: string;
    qrCodeBase64: string;
    value: number;
    status: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaid, setIsPaid] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const createPixPayment = async () => {
      try {
        setIsLoading(true);
        const response = await apiRequest('POST', '/api/payment/create-pix', {
          sessionId,
          value: 5.00,
        });
        const data = await response.json();
        setPixData(data);
        setIsLoading(false);
      } catch (err: any) {
        console.error('Erro ao criar PIX:', err);
        setError(err.message || 'Erro ao criar pagamento PIX');
        setIsLoading(false);
        toast({
          title: "Erro ao criar pagamento",
          description: "Não foi possível gerar o código PIX. Tente novamente.",
          variant: "destructive",
        });
      }
    };

    createPixPayment();
  }, [sessionId, toast]);

  useEffect(() => {
    if (!pixData || isPaid) return;

    const checkPaymentStatus = async () => {
      try {
        const response = await apiRequest('GET', `/api/payment/check-status/${sessionId}`);
        const data = await response.json();
        
        if (data.status === 'paid') {
          setIsPaid(true);
          toast({
            title: "Pagamento confirmado! 🎉",
            description: "Redirecionando para sua leitura...",
          });
          
          setTimeout(() => {
            setLocation('/leitura');
          }, 2000);
        }
      } catch (err) {
        console.error('Erro ao verificar status:', err);
      }
    };

    const interval = setInterval(checkPaymentStatus, 3000);

    return () => clearInterval(interval);
  }, [pixData, isPaid, sessionId, setLocation, toast]);

  const handleCopyPix = () => {
    if (pixData?.qrCode) {
      navigator.clipboard.writeText(pixData.qrCode);
      toast({
        title: "Código PIX copiado!",
        description: "Cole no aplicativo do seu banco para pagar.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <StarfieldBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background/80 pointer-events-none" />
        <Header />
        <main className="relative z-10 pt-20 min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="mystical-border w-full max-w-md bg-card/50 backdrop-blur-sm">
              <CardContent className="py-16 flex flex-col items-center gap-6">
                <div className="relative">
                  <Loader2 className="w-16 h-16 text-ring animate-spin" />
                  <div className="absolute inset-0 blur-xl opacity-50">
                    <Loader2 className="w-16 h-16 text-ring animate-spin" />
                  </div>
                </div>
                <p className="text-muted-foreground font-serif text-lg animate-pulse">Preparando seu portal místico...</p>
              </CardContent>
            </Card>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !pixData) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <StarfieldBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background/80 pointer-events-none" />
        <Header />
        <main className="relative z-10 pt-20 min-h-screen flex items-center justify-center px-4">
          <Card className="mystical-border w-full max-w-md bg-card/50 backdrop-blur-sm">
            <CardHeader className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-destructive/20 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-destructive" />
              </div>
              <CardTitle className="text-2xl font-display text-ring">Ops! Algo deu errado</CardTitle>
              <CardDescription className="font-serif text-base">
                {error || 'Não foi possível conectar ao oráculo do pagamento'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => window.location.reload()}
                className="w-full bg-ring text-black hover:bg-ring/90 py-6"
                data-testid="button-retry"
              >
                Tentar Novamente
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarfieldBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background/80 pointer-events-none" />
      <Header />

      <main className="relative z-10 pt-20 min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl"
        >
          <Card className="mystical-border bg-card/50 backdrop-blur-md overflow-hidden">
            <CardHeader className="text-center space-y-4 pb-6">
              <motion.div 
                className="flex justify-center"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-ring/30 to-primary/30 rounded-full flex items-center justify-center ethereal-glow">
                  <Smartphone className="w-10 h-10 text-ring drop-shadow-lg" />
                </div>
              </motion.div>
              
              <div className="space-y-2">
                <CardTitle className="text-3xl md:text-4xl font-display text-gradient">
                  Pagamento via PIX
                </CardTitle>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-ring" />
                  <Eye className="w-4 h-4 text-ring animate-pulse-glow" />
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-ring" />
                </div>
              </div>
              
              <CardDescription className="text-base font-serif text-foreground/70">
                Escaneie o QR Code ou copie o código para desbloquear seu oráculo
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-8 pb-8">
              <div className="mystical-border rounded-2xl p-6 md:p-8 space-y-6 bg-background/30">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground font-serif mb-3 flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Valor do Portal Místico
                    <Sparkles className="w-4 h-4" />
                  </p>
                  <motion.p 
                    className="text-4xl md:text-5xl font-display font-bold text-gradient"
                    animate={{ 
                      textShadow: [
                        "0 0 10px hsl(var(--ring) / 0.3)",
                        "0 0 20px hsl(var(--ring) / 0.5)",
                        "0 0 10px hsl(var(--ring) / 0.3)",
                      ]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    R$ {pixData.value.toFixed(2)}
                  </motion.p>
                </div>

                <div className="aspect-square bg-white rounded-2xl p-4 md:p-6 flex items-center justify-center shadow-xl">
                  {pixData.qrCodeBase64 ? (
                    <motion.img
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      src={pixData.qrCodeBase64}
                      alt="QR Code PIX"
                      className="w-full h-full object-contain rounded-lg"
                      data-testid="img-qr-code"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-ring/10 rounded-lg flex items-center justify-center">
                      <Loader2 className="w-12 h-12 text-ring animate-spin" />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-center text-muted-foreground font-serif flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" />
                    Ou copie o código PIX abaixo
                  </p>
                  <div className="flex gap-3">
                    <div className="flex-1 bg-background/80 rounded-xl border border-ring/20 p-3 overflow-hidden backdrop-blur-sm">
                      <p className="text-xs md:text-sm font-mono truncate text-muted-foreground">
                        {pixData.qrCode}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={handleCopyPix}
                      className="h-full px-4 bg-ring/10 border-ring/30 hover:bg-ring/20"
                      data-testid="button-copy-pix"
                    >
                      <Copy className="w-5 h-5 text-ring" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {isPaid ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mystical-border rounded-xl p-6 flex items-center gap-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10"
                  >
                    <div className="relative">
                      <CheckCircle2 className="w-10 h-10 text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                      <div className="absolute inset-0 blur-xl opacity-50">
                        <CheckCircle2 className="w-10 h-10 text-green-500" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-display font-semibold text-lg text-green-500">Pagamento confirmado!</p>
                      <p className="text-sm text-muted-foreground font-serif">Abrindo portal místico...</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    className="mystical-border rounded-xl p-6 flex items-center gap-4 bg-ring/5"
                    animate={{ 
                      borderColor: [
                        "hsl(var(--ring) / 0.3)",
                        "hsl(var(--ring) / 0.6)",
                        "hsl(var(--ring) / 0.3)",
                      ]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Loader2 className="w-7 h-7 text-ring animate-spin flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-serif text-foreground/80 leading-relaxed">
                        Aguardando confirmação do pagamento pelo oráculo...
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="flex items-center justify-center gap-2 pt-2">
                  <div className="h-px w-8 bg-gradient-to-r from-transparent to-ring/30" />
                  <p className="text-xs text-center text-muted-foreground font-serif italic px-2">
                    Confirmação automática e instantânea
                  </p>
                  <div className="h-px w-8 bg-gradient-to-l from-transparent to-ring/30" />
                </div>
              </div>
            </CardContent>
          </Card>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center text-sm text-muted-foreground font-serif mt-6 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-ring" />
            Pagamento seguro e criptografado
            <Sparkles className="w-4 h-4 text-ring" />
          </motion.p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
