"use client";

import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode';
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
        if (scannerRef.current) {
            // Stop camera scanning if it's active
            if (scannerRef.current.isScanning) {
                await scannerRef.current.stop();
            }
            scannerRef.current.scanFile(file, true)
            .then(decodedText => {
                onScanSuccess(decodedText);
            })
            .catch(err => {
                const errorMessage = `Error scanning file: ${err.message || err}`;
                console.error(errorMessage);
                onScanError?.(errorMessage);
                toast({
                    variant: 'destructive',
                    title: 'QR Scan Error',
                    description: 'Could not find a QR code in the uploaded image.',
                });
            });
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred during file scan.";
        console.error(errorMessage);
        onScanError?.(errorMessage);
      }
    }
  };

  useEffect(() => {
    const startScanner = async () => {
      try {
        // We need a scanner instance for both camera and file scanning
        const newScanner = new Html5Qrcode(scannerId, { verbose: false });
        scannerRef.current = newScanner;

        await Html5Qrcode.getCameras();
        setHasPermission(true);

        newScanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText, _decodedResult) => {
            if (newScanner.getState() === Html5QrcodeScannerState.SCANNING) {
              newScanner.stop().then(() => {
                onScanSuccess(decodedText);
              }).catch(err => console.error("Failed to stop scanner", err));
            }
          },
          (errorMessage) => {
            // This callback is called frequently for camera scanning, so we don't do much.
          }
        ).catch(err => {
            setHasPermission(false);
            console.error(err);
            onScanError?.(err.message || 'Failed to start QR scanner.');
        });

      } catch (err) {
        setHasPermission(false);
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
        onScanError?.(`Camera permission denied or no camera found. You can still upload an image. ${errorMessage}`);
      }
    };
    
    startScanner();

    return () => {
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current.stop().catch(err => {
            console.error("Error stopping the scanner: ", err)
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
