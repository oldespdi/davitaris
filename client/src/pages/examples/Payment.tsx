import { Router } from 'wouter';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { Toaster } from '@/components/ui/toaster';
import Payment from '../Payment';

export default function PaymentExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Payment />
        <Toaster />
      </Router>
    </QueryClientProvider>
  );
}
