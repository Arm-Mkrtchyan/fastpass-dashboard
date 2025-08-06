import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Flex } from '@chakra-ui/react'
import {
  RouteLoading,
  RouterTransition,
  Header
} from '@/components'
// import fastpassAbi from '@/abis/fastpass.json'
// import { useReadContract } from "wagmi";

export const Layout = () => {
  const { pathname } = useLocation()
  /* const { data, isError, isLoading } = useReadContract({
     address: contractAddress, event add
     abi: fastpassAbi,
     functionName: 'isApprovedAgent',
     args: ['0x...'],
   });*/

  return (
    <Flex
      flexDirection="column"
      minH="full"
      w='full'
    >
      <Header/>
      <Suspense fallback={ <RouteLoading/> }>
        <RouterTransition routerName={ pathname }>
          <Flex
            alignItems='center'
            justifyContent='center'
            w='full'
            p='2rem'
          >
            <Flex
              flexDirection='column'
              bg='white'
              p={ { base: '2rem', sm: '4rem' } }
              rounded='2rem'
              minWidth={ { base: 'auto', md: '55rem' } }
              minH='30rem'
            >
              <Outlet/>
            </Flex>
          </Flex>
        </RouterTransition>
      </Suspense>
    </Flex>
  )
}

export default Layout
