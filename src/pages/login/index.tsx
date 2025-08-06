import { JSX, useEffect, useState } from 'react';
import { Button, Flex, Heading, Input, Text } from "@chakra-ui/react";
import { useAccount } from "wagmi";
import { POPUP_TYPES, ROUTE_PATHS } from "@/utils/constants.ts";
import { usePopup } from "@/providers/popupProvider.tsx";
import { useCheckUserAddress } from "@/hooks/queries/useCheckUserAddress.ts";
import type { AddressType } from "@/utils/types/global.ts";
import { Spinner } from "@/components";
import { useToken } from "@/providers/tokenProvider.tsx";
import { useNavigate } from "react-router";

const Login: () => JSX.Element = () => {
  const { openPopup } = usePopup()
  const { isConnected, address } = useAccount();
  const [token, setToken] = useState<string>('');
  const { data: isAgent, isLoading } = useCheckUserAddress(address as AddressType)
  const { token: userToken, saveToken } = useToken()
  const navigate = useNavigate();
  const handelLogin = () => {
    if (isConnected && token.trim()) {
      console.log('should save token', token.trim())
      saveToken(token.trim());
    } else {
      openPopup(POPUP_TYPES.CONNECT_WALLET, 'Connect Your Wallet', {})
    }
  }

  useEffect(() => {
    if (address && !isLoading && isAgent && userToken) {
      navigate(ROUTE_PATHS.HISTORY)
    }

  }, [isLoading, address, isAgent, userToken, navigate]);

  return (
    <>
      { isConnected && !isLoading && !isAgent ? <Heading textAlign='center' mt='9rem'>You are not Agent</Heading> :
        isLoading ? (
          <Spinner
            w="50px"
            h="50px"
            size="4px"
            color="--chakra-colors-blue-300"
          />
        ) : (
          <>
            <Heading
              textAlign='center'
              mb='2rem'
              color='gray.550'
              fontSize='1.8rem'
            >
              { isConnected ? 'Login to Agent Panel' : 'Connect Wallet' }
            </Heading>
            <Text
              fontSize='1.4rem'
              color='gray.500'
              mb='4rem'
              textAlign='center'
            >
              { isConnected ? 'Access your event check-in dashboard to scan tickets and manage entries.' : 'Please connect your wallet before proceeding.' }
            </Text>
            { isConnected && (
              <Input
                variant='login'
                placeholder='Enter your access token'
                mb='4rem'
                value={ token }
                onChange={ (e) => setToken(e.target.value) }
              />
            ) }

            <Button
              variant='login'
              onClick={ handelLogin }
              mt='auto'
              disabled={ isConnected && !token.trim() }
            >
              { isConnected ? 'Login' : 'Connect Wallet' }
            </Button>
          </>
        )
      }
    </>
  );
};

export default Login;
