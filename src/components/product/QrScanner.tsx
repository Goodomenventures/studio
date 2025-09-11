"use client";

import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CameraOff, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '../ui/input';

interface QrScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanError?: (errorMessage: string) => void;
}

const QrScanner = ({ onScanSuccess, onScanError }: QrScannerProps) => {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const { toast } = useToast();
  const scannerId = "qr-code-reader";

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      try {
        if (!scannerRef.current) {
          scannerRef.current = new Html5Qrcode(scannerId, { verbose: false });
        }
        
        // Stop camera scanning if it's active
        if (scannerRef.current.isScanning) {
            await scannerRef.current.stop();
        }

        const decodedText = await scannerRef.current.scanFile(file, true);
        onScanSuccess(decodedText);
        
      } catch (err) {
        const errorMessage = `Error scanning file: ${err instanceof Error ? err.message : String(err)}`;
        console.error(errorMessage);
        onScanError?.(errorMessage);
        toast({
            variant: 'destructive',
            title: 'QR Scan Error',
            description: 'Could not find a QR code in the uploaded image.',
        });
      }
    }
  };

  useEffect(() => {
    let isMounted = true;
    scannerRef.current = new Html5Qrcode(scannerId, { verbose: false });
    const html5Qrcode = scannerRef.current;

    const startScanner = async () => {
      try {
        await Html5Qrcode.getCameras();
        if (!isMounted) return;
        setHasPermission(true);

        html5Qrcode.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText, _decodedResult) => {
            if (html5Qrcode.isScanning) {
              html5Qrcode.stop().then(() => {
                onScanSuccess(decodedText);
              }).catch(err => console.error("Failed to stop scanner after success", err));
            }
          },
          (errorMessage) => {
            // This is a verbose callback, only log actual errors
            if (!errorMessage.includes('No QR code found')) {
               // console.log(`QR Scanner Error: ${errorMessage}`);
            }
          }
        ).catch(err => {
            if (isMounted) {
                setHasPermission(false);
                const errorMessage = err instanceof Error ? err.message : String(err);
                console.error(`QR Scanner start error: ${errorMessage}`);
                onScanError?.(errorMessage);
            }
        });

      } catch (err) {
        if(isMounted) {
            setHasPermission(false);
            const errorMessage = `Camera permission denied or no camera found. You can still upload an image. ${err instanceof Error ? err.message : String(err)}`;
            console.error(errorMessage);
            onScanError?.(errorMessage);
        }
      }
    };
    
    startScanner();

    return () => {
      isMounted = false;
      if (html5Qrcode && html5Qrcode.isScanning) {
        html5Qrcode.stop().catch(err => {
            console.error("Error stopping the scanner on cleanup: ", err)
        });
      }
    };
  }, [onScanSuccess, onScanError]);

  return (
    <div>
        <div id={scannerId} className="w-full rounded-md" />
        
        {hasPermission === false && (
            <Alert variant="destructive" className='mt-4'>
                <CameraOff className="h-4 w-4" />
                <AlertTitle>Camera Access Denied</AlertTitle>
                <AlertDescription>
                    Please grant camera permissions to use the live scanner, or upload a file instead.
                </AlertDescription>
            </Alert>
        )}

        <div className="mt-4 pt-4 border-t">
          <Input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleFileChange}
            className="hidden" 
          />
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload QR Code Image
          </Button>
        </div>
    </div>
  );
};

export default QrScanner;
