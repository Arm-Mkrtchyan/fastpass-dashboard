import type { AddressType } from "@/utils/types/global";

export const BAHAMUT_CHAIN_ID = 5165

export const HORIZON_CHAIN_ID = 2552

export const METAMASK_DOWNLOAD_URL = 'https://metamask.io/download/'

export const API_URL = 'https://fapi.ftnscan.com'

export const HISTORY_ENDPOINT = '/admin/checkin-history'

export const CHECKIN_ENDPOINT = '/checkin'

export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000'

export const API_REVALIDATION_BASE_TIME = 60 * 1_000

export const ROUTE_PATHS = {
  SCANNER: '/scan',
  LOGIN: '/',
  HISTORY: '/history',
}

export const QUERY_KEYS_FACTORY = {
  CHECK_USER_ADDRESS: (userAddress: AddressType) => ['check-user-address', userAddress],
  GET_HISTORY: (userAddress: AddressType) => ['get-history', userAddress],
  CHECKIN_TICKET: (userAddress: AddressType) => ['checkin-ticket', userAddress]
}

export const WHITE_LIST_OF_RESET_QUERY = []

export const CONNECTION_STATE = {
  DISCONNECTED: 'disconnected' as const,
  INITIALIZING: 'initializing' as const,
  CONNECTING: 'connecting' as const,
  CONNECTED: 'connected' as const,
  FAILED: 'failed' as const
}

export const POPUP_TYPES = {
  ERROR: 'error',
  CONNECT_WALLET: 'connect',
  WARNING: 'warning',
  LOADING: 'loading',
}


export const POPUP_TITLES: Record<string, string> = {
  [POPUP_TYPES.CONNECT_WALLET]: 'Connect Wallet',
}

export enum ConnectorsWithTypes {
  INJECTED = 'injected',
  METAMASK = 'metaMask,metaMask-io,io.metamask,io.metamask.mobile,metaMaskSDK',
  WALLET_CONNECT = 'walletConnect',
  YO_WALLET = 'yoWallet,yo-wallet',
  ONE_KEY = 'oneKey,so.onekey.app.wallet,onekey-io,onekey'
}


export const CONNECTORS_IDS = {
  METAMASK: 'metaMaskSDK',
  WALLET_CONNECT: 'walletConnect'
}