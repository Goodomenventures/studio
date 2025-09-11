import { Loader2 } from 'lucide-react';
import Image from 'next/image';

export default function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center gap-4 mb-4">
        <Image src="https://cdn.shopify.com/s/files/1/0640/8660/5907/files/fto-ws-logo1.png?v=1757571463" alt="FTO-Wholesale Logo" width={100} height={100} className="rounded-lg mb-4" />
        <h1 className="text-4xl font-headline font-bold text-primary">
          Fine Thread Overseas - Wholesale
        </h1>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>Loading...</span>
      </div>
    </div>
  );
}
