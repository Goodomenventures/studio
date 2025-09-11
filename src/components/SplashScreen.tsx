import { Rocket, Loader2 } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="flex items-center gap-4 mb-4">
        {/* <Rocket className="w-16 h-16 text-primary animate-pulse" /> */}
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
