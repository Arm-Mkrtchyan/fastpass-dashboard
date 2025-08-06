import { JSX, type ReactNode } from 'react'
import {
  TanStackQueryProvider, TokenProvider,
  WagmiProvider
} from '@/providers'
import Popup from "@/components/popup";
import { PopupProvider } from "@/providers/popupProvider";

interface RootProviderProps {
  children: ReactNode
}

export const RootProvider: ({ children }: RootProviderProps) => JSX.Element = (
  {
    children
  }: RootProviderProps) => {
  return (
    <WagmiProvider>
      <TanStackQueryProvider>
        <TokenProvider>
          <PopupProvider>
            { children }
            <Popup/>
          </PopupProvider>
        </TokenProvider>
      </TanStackQueryProvider>
    </WagmiProvider>
  )
}
