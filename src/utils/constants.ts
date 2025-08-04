import type { AddressType } from "@/utils/types/global";

export const BAHAMUT_CHAIN_ID = 5165

export const HORIZON_CHAIN_ID = 2552

export const METAMASK_DOWNLOAD_URL = 'https://metamask.io/download/'

export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000'

export const API_REVALIDATION_BASE_TIME = 60 * 1_000

export const ROUTE_PATHS = {
  SCANNER: '/',
  HISTORY: '/history',
}

export const QUERY_KEYS_FACTORY = {
  FETCH_EVENTS: (filterBy: string) => ['fetch-events', filterBy],
  FETCH_EVENT: (eventAddress: AddressType) => ['fetch-event', eventAddress],
  FETCH_TICKETS: (userAddress: AddressType) => ['fetch-tickets', userAddress]
}

export const WHITE_LIST_OF_RESET_QUERY = []

export const CONNECTION_STATE = {
  DISCONNECTED: 'disconnected' as const,
  INITIALIZING: 'initializing' as const,
  CONNECTING: 'connecting' as const,
  CONNECTED: 'connected' as const,
  FAILED: 'failed' as const
}

export const POPUP_TYPE = {
  ERROR: 'error',
  CONNECT_WALLET: 'connect',
  WARNING: 'warning',
  LOADING: 'loading',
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