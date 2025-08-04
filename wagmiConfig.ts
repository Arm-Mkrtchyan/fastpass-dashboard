import { http, createConfig,  } from 'wagmi'
import {  metaMask, walletConnect } from 'wagmi/connectors'
import { bahamut, type Chain  } from 'wagmi/chains'

const projectId = '242951c9e49d577e5fbe71c0447fe8eb'
const horizon: Chain = {
  id: 2552,
  name: 'Horizon',
  nativeCurrency: {
    decimals: 18,
    name: 'Fasttoken',
    symbol: 'FTN',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc1-horizon.bahamut.io'],
    },
    public: {
      http: ['https://rpc1-horizon.bahamut.io'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Horizon Explorer',
      url: 'https://horizon.ftnscan.com',
    },
  },
  testnet: true
};

export const config = createConfig({
  chains: [bahamut, horizon],
  ssr: true,
  connectors: [
    walletConnect(
      {
        projectId,
        showQrModal: true,
        qrModalOptions: {
          themeVariables: {
            '--wcm-z-index': '9999',
          },
          explorerRecommendedWalletIds: [
            '6db5c2cd78ea5a09e820b7543dacc90bf3b1727e5bbaddff544b301de1f74f39', // fastex wallet
            'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96', // metamask
            'ecc4036f814562b41a5268adc86270fba1365471402006302e70169465b7ac18'
          ],
        },
      }),
    metaMask(),
  ],
  transports: {
    [bahamut.id]: http(),
    [horizon.id]: http(),
  }
})