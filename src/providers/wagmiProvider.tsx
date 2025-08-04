'use client'

import { PropsWithChildren } from 'react'
import { WagmiProvider as Wagmi } from 'wagmi'

import { config } from '../../wagmiConfig.ts'

export const WagmiProvider = ({ children }: PropsWithChildren) => {
  return (
    <Wagmi config={config} reconnectOnMount>
      {children}
    </Wagmi>
  )
}
