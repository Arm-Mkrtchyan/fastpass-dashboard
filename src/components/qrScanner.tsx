import { JSX, useEffect, useRef, useState } from 'react';
import {BrowserMultiFormatReader} from '@zxing/browser';

type QRScannerProps = {
  onSuccess: (scannedData: string) => void;
};

const QRScanner: ({ onSuccess }: { onSuccess: any }) => JSX.Element = ({ onSuccess }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader>(null);
  console.log(' scanned data - > ', result)
  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();
    codeReaderRef.current = codeReader;

    let stopStream = () => {
    };

    const startScanner = async () => {
      try {
        const devices = await BrowserMultiFormatReader.listVideoInputDevices();
        if (devices.length === 0) {
          setError('No video input devices found.');
          return;
        }

        const selectedDeviceId = devices[0].deviceId;

        await codeReader.decodeFromVideoDevice(
          selectedDeviceId,
          videoRef.current!,
          (result, _error, controls) => {
            if (result) {
              setResult(result.getText());
              controls.stop(); // Stop decoding
            }
          }
        );

        stopStream = () => {
          const stream = videoRef.current?.srcObject as MediaStream | null;
          if (stream) {
            stream.getTracks().forEach((track) => track.stop());
            if (videoRef.current) {
              videoRef.current.srcObject = null;
            }
          }
        };
      } catch (err) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        setError(err?.message || 'Failed to start scanner.');
      }
    };

    startScanner();

    return () => {
      stopStream();
    };
  }, []);

  useEffect(() => {
    if (result) {
      onSuccess(JSON.parse(result) as never);
      setResult(null);
    }
  }, [result]);

  return (
    <div>
      <h2>QR Code Scanner</h2>
      <video
        ref={videoRef}
        style={{width: '100%', maxWidth: 400, border: '1px solid #ccc'}}
        autoPlay
        muted
      />
      {result && (
        <p style={{color: 'green'}}>
          ✅ QR Code detected: <strong>{result}</strong>
        </p>
      )}
      {error && (
        <p style={{color: 'red'}}>
          ❌ Error: <strong>{error}</strong>
        </p>
      )}
    </div>
  );
};

export default QRScanner;
