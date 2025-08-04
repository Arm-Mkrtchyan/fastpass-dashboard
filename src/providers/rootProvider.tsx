import { JSX, type ReactNode } from 'react'
import {
  TanStackQueryProvider,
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
        <PopupProvider>
          { children }
          <Popup/>
        </PopupProvider>
      </TanStackQueryProvider>
    </WagmiProvider>
  )
}
