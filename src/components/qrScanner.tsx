import { JSX, useEffect, useRef, useState } from 'react';
import { Flex, Image } from '@chakra-ui/react'
import { BrowserMultiFormatReader } from '@zxing/browser';
import scanFrame from '@/assets/scan_frame.png'

type QRScannerProps = {
  onSuccess: (scannedData: string) => void;
};

const QRScanner: ({ onSuccess }: QRScannerProps) => JSX.Element = ({ onSuccess }) => {
  const videoRef = useRef<HTMLVideoElement>(null!);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader>(null!);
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
    <Flex
      justifyContent='center'
      position='relative'
    >
      <Image
        src={ scanFrame }
      />
      <video
        ref={ videoRef }
        style={
          {
            width: '15rem',
            height: '16rem',
            position: 'absolute',
            top: '8rem',
            left: 'calc(50% - 7rem)'
          }
        }
        autoPlay
        muted
      />
      { error && (
        <p style={ { color: 'red' } }>
          ❌ Error: <strong>{ error }</strong>
        </p>
      ) }
    </Flex>
  );
};

export default QRScanner;
