import { JSX, useState } from 'react';
import QRScanner from "@/components/qrScanner.tsx";
import { Button } from "@chakra-ui/react";

const FastPassScanner: () => JSX.Element = () => {
  const [showScan, setShowScan] = useState(false)
const handleSuccess = (scannedData) => {
  if (scannedData) {
    console.log('scannedData -> ', scannedData)
    setShowScan(false)
  }
}
  return (
    <div>
      <Button onClick={() => setShowScan(true)}>Scan fastpass</Button>
      {showScan &&  <QRScanner onSuccess={ handleSuccess }/> }
    </div>
  );
};

export default FastPassScanner;
