import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Flex } from '@chakra-ui/react'
import {
  RouteLoading,
  RouterTransition,
  Header
} from '@/components'

export const Layout = () => {
  const { pathname } = useLocation()

  return (
    <Flex
      flexDirection="column"
      minH="full"
      gap='4rem'
    >
      <Header/>
      <Suspense fallback={ <RouteLoading/> }>
        <RouterTransition routerName={ pathname }>
          <Outlet/>
        </RouterTransition>
      </Suspense>
    </Flex>
  )
}

export default Layout
