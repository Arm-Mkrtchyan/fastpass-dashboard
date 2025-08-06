'use client'

import { memo, useState, useEffect } from 'react'
import {
  Box,
  Button,
  Icon,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Portal,
  useDisclosure,
  Text
} from '@chakra-ui/react'
import { usePopup } from '@/providers/popupProvider'
import { POPUP_TYPES } from '@/utils/constants'
import { useAccount, useDisconnect } from 'wagmi'
import { RxExit, RxTriangleDown } from 'react-icons/rx'
import { trimString } from '@/utils/helpers'
import { useToken } from "@/providers/tokenProvider.tsx";

const ConnectWalletBtn = () => {
  const { onOpen, isOpen, onClose } = useDisclosure()
  const { disconnect } = useDisconnect()
  const { clearToken } = useToken()
  const { openPopup } = usePopup()
  const { address } = useAccount()

  const handleDisconnect = () => {
    clearToken()
    disconnect()
  }

  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])

  const openConnect = () => {
    openPopup(POPUP_TYPES.CONNECT_WALLET, 'Connect Your Wallet', {})
  }

  return isClient && address ? (
    <Popover
      isOpen={ isOpen }
      onOpen={ onOpen }
      onClose={ onClose }
      variant="base"
      placement="bottom-end"
    >
      <PopoverTrigger>
        <Button
          variant="popover-btn"
          aria-label="Open user dropdown"
          rightIcon={ <Icon as={ RxTriangleDown } fontSize="1.6rem"/> }
        >
          { trimString(address, 4, 4) }
        </Button>
      </PopoverTrigger>
      <Portal appendToParentPortal={ false }>
        <PopoverContent w="20rem">
          <Button
            onClick={ handleDisconnect }
            variant="unstyled"
            display="flex"
            alignItems="center"
            fontSize="1.6rem"
            gap={ 3 }
            justifyContent="flex-start"
          >
            <Icon as={ RxExit }/>
            Disconnect
          </Button>
        </PopoverContent>
      </Portal>
    </Popover>
  ) : (
    <Button variant="login" w='auto' onClick={ openConnect }>
      Connect Wallet
    </Button>
  )
}

export default memo(ConnectWalletBtn)
