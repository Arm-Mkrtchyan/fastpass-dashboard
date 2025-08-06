import { useState } from "react";
import { Button, Text, Image, HStack, Box } from '@chakra-ui/react'
import { useConnect } from "wagmi";

import connectWalletSquare from '@/assets/connectWalletSquare.svg'
import metamaskIcon from '@/assets/metamask.svg'
import { useDidUpdate, } from '@/hooks'
import { CONNECTION_STATE, CONNECTORS_IDS } from '@/utils/constants'
import { usePopup } from "@/providers/popupProvider";

function Connect() {
  const { connectors, connect } = useConnect();
  const [activeConnector, setActiveConnector] = useState(connectors[0]);
  const [status, setStatus] = useState<any>(CONNECTION_STATE.DISCONNECTED);
  const {
    onClose
  } = usePopup()
  const handleConnect = async () => {
    setStatus(CONNECTION_STATE.INITIALIZING)
    connect({ connector: activeConnector })
    if (activeConnector.id === CONNECTORS_IDS.WALLET_CONNECT) {
      const provider: any = await activeConnector.getProvider();
      provider.on('display_uri', () => {
        onClose()
      });
    } else {
      onClose()
    }
  }

  useDidUpdate(() => {
    if (status === CONNECTION_STATE.CONNECTING) {
      onClose()
    }
  }, [status])

  return (
    <Box mt={ 4 } p='1rem 3rem' textAlign='center'>
      <HStack spacing="2rem" flexDirection={ { sm: 'row', base: 'column' } }>
        { connectors.map(connector => {
          const isMetamask = connector.id === CONNECTORS_IDS.METAMASK;
          return (
            <Button
              aria-label={ `Connect with ${ isMetamask ? 'metamask' : 'wallet connect' }` }
              h='auto'
              p='2rem'
              gap='0.6rem'
              key={ connector.id }
              variant="wallet"
              borderColor={ activeConnector.id === connector.id ? 'magenta.400' : 'gray.150' }
              onClick={ () => setActiveConnector(connector) }
            >
              <Image
                alt="wallet connect"
                src={ (isMetamask ? metamaskIcon : connectWalletSquare) as string }
              />
              <Text fontSize="1.8rem" fontWeight={ 400 } color='gray.900'>
                { isMetamask ? 'Metamask' : "Wallet Connect" }
              </Text>
            </Button>
          )
        }) }
      </HStack>
      <Button
        variant='filled'
        mt='3rem'
        onClick={ handleConnect }
        p='2rem'
        isLoading={ status === CONNECTION_STATE.INITIALIZING }
      >
        Connect Wallet
      </Button>
    </Box>
  )
}

export default Connect
