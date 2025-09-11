"use client";

import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CameraOff } from 'lucide-react';

interface QrScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanError?: (errorMessage: string) => void;
}

const QrScanner = ({ onScanSuccess, onScanError }: QrScannerProps) => {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const { toast } = useToast();
  const scannerId = "qr-code-reader";

  useEffect(() => {
    const startScanner = async () => {
      try {
        await Html5Qrcode.getCameras();
        setHasPermission(true);

        const newScanner = new Html5Qrcode(scannerId);
        scannerRef.current = newScanner;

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
            // This callback is called frequently, only log/toast if needed for debugging
            // onScanError?.(errorMessage);
          }
        ).catch(err => {
            setHasPermission(false);
            console.error(err);
            onScanError?.(err.message || 'Failed to start QR scanner.');
        });

      } catch (err) {
        setHasPermission(false);
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
        onScanError?.(`Camera permission denied or no camera found. ${errorMessage}`);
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
                    Please grant camera permissions in your browser settings to use the QR scanner.
                </AlertDescription>
            </Alert>
        )}
    </div>
  );
};

export default QrScanner;
