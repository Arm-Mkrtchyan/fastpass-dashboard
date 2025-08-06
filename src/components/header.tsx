import {
  Box,
} from '@chakra-ui/react'
import { BaseSearch, ConnectWalletBtn } from "@/components";
import { POPUP_TITLES, POPUP_TYPES } from "@/utils/constants";
import { usePopup } from "@/providers/popupProvider";
import { Navbar } from "@/components/navbar.tsx";

export const Header = () => {
  const { openPopup } = usePopup()
  const handleOpenConnect = () => {
    openPopup(POPUP_TYPES.CONNECT_WALLET, POPUP_TITLES[POPUP_TYPES.CONNECT_WALLET])
  }
  return (
    <Box
      as="header"
      w="100vw"
      borderStyle={ 'solid' }
      py={ { base: '1.2rem', md: '1.6rem' } }
      px={ '4rem' }
      display='flex'
      justifyContent='space-between'
      alignItems='center'
    >
      {/*<BaseSearch/>*/}
      <Navbar/>
      <ConnectWalletBtn/>
    </Box>
  )
}
