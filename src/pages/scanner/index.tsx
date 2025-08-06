import { JSX, useEffect, useState } from 'react';
import QRScanner from "@/components/qrScanner.tsx";
import {  Heading, Text } from "@chakra-ui/react";
import { useCheckinTicket } from "@/hooks/queries/useCheckinTicket.ts";
import { Spinner } from "@/components";

const FastPassScanner: () => JSX.Element = () => {
  const [scannedData, setScannedData] = useState();

  const { data, isLoading } = useCheckinTicket(scannedData)
  const handleSuccess = (scannedData) => {
    console.log('Scanned Data:', scannedData);
    setScannedData(scannedData);
  }

  useEffect(() => {
    if (!isLoading && data) {
      if (data.success) {
        // Handle successful check-in
        console.log('Check-in successful:', data);
      } else {
        // Handle check-in failure
        console.error('Check-in failed:', data.message);
      }
    }
  }, [data, isLoading]);

  return (
    <>
      <Heading
        textAlign='center'
        mb='2rem'
        color='gray.550'
        fontSize='1.8rem'
      >
        Scan Ticket QR
      </Heading>
      <Text
        fontSize='1.4rem'
        color='gray.500'
        textAlign='center'
        maxW='30rem'
        margin='0 auto 4rem'
      >
        Align the ticket’s QR code within the frame to scan and check in
      </Text>

      { isLoading ?
        <Spinner
          w="50px"
          h="50px"
          size="4px"
          color="--chakra-colors-blue-300"
        /> :
        <QRScanner onSuccess={ handleSuccess }/>
      }
    </>
  );
};

export default FastPassScanner;
