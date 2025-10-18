import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Copy, Smartphone, Loader2 } from 'lucide-react';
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
      <div className="min-h-screen relative">
        <StarfieldBackground />
        <Header />
        <main className="relative z-10 pt-20 min-h-screen flex items-center justify-center px-4">
          <Card className="border-ring/30 shadow-xl w-full max-w-md">
            <CardContent className="py-12 flex flex-col items-center gap-4">
              <Loader2 className="w-12 h-12 text-ring animate-spin" />
              <p className="text-muted-foreground font-serif">Gerando código PIX...</p>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !pixData) {
    return (
      <div className="min-h-screen relative">
        <StarfieldBackground />
        <Header />
        <main className="relative z-10 pt-20 min-h-screen flex items-center justify-center px-4">
          <Card className="border-ring/30 shadow-xl w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-display text-ring">Erro</CardTitle>
              <CardDescription className="font-serif">
                {error || 'Não foi possível gerar o código PIX'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => window.location.reload()}
                className="w-full bg-ring text-black hover:bg-ring/90"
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
                Pagamento via PIX
              </CardTitle>
              <CardDescription className="text-base font-serif">
                Escaneie o QR Code ou copie o código para pagar
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="bg-background/50 rounded-lg p-6 space-y-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Valor:</p>
                  <p className="text-3xl font-display font-bold text-ring">
                    R$ {pixData.value.toFixed(2)}
                  </p>
                </div>

                <div className="aspect-square bg-white rounded-lg p-4 flex items-center justify-center">
                  {pixData.qrCodeBase64 ? (
                    <img
                      src={pixData.qrCodeBase64}
                      alt="QR Code PIX"
                      className="w-full h-full object-contain"
                      data-testid="img-qr-code"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-ring/10 rounded flex items-center justify-center">
                      <Loader2 className="w-8 h-8 text-ring animate-spin" />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground text-center">
                    Ou copie o código PIX:
                  </p>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-background rounded border border-border p-2 overflow-hidden">
                      <p className="text-xs font-mono truncate text-muted-foreground">
                        {pixData.qrCode}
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
                {isPaid ? (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="font-semibold text-green-500">Pagamento confirmado!</p>
                      <p className="text-sm text-muted-foreground">Redirecionando...</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-ring/10 border border-ring/30 rounded-lg p-4 flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-ring animate-spin" />
                    <p className="text-sm text-muted-foreground font-serif">
                      Aguardando pagamento...
                    </p>
                  </div>
                )}

                <p className="text-xs text-center text-muted-foreground font-serif">
                  O pagamento será confirmado automaticamente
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
