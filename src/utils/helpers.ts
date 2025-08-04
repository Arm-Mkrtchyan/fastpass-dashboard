import { METAMASK_ERRORS } from "@/utils/error/constants";
import { METAMASK_DOWNLOAD_URL, QUERY_KEYS_FACTORY, WHITE_LIST_OF_RESET_QUERY } from "@/utils/constants";
import { isMobile, isSafari } from "react-device-detect";
import type { QueryClient } from "@tanstack/react-query";

export const isClient = typeof window !== 'undefined'

export const sleep = (time?: number) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(null)
    }, time ?? 1000)
  })
}

export const getDAppUrl = () => {
  if (!isClient) return ''

  const { host, pathname, search } = window.location
  const pageUrlWithoutProtocol = encodeURI(host + pathname + search)

  const dappURl = isSafari && !isMobile ? METAMASK_DOWNLOAD_URL : 'dapp://'

  return `${dappURl}${pageUrlWithoutProtocol}`
}

export const userRejectedTx = (err: any) => {
  if (err.cause && err.cause.walk) {
    const { code } = err.cause.walk()
    if (code === METAMASK_ERRORS.userRejectedRequest.code) {
      return true
    }
  }

  return err.code === METAMASK_ERRORS.userRejectedRequest.code
}

export const isMetaMaskAvailable = () =>
  isClient && !!window?.ethereum?.isMetaMask


export const reFetchQueryCalls = (
  queryClient: QueryClient,
  ignoreWhiteList?: Array<(typeof WHITE_LIST_OF_RESET_QUERY)[number]>
) => {
  const whiteList = WHITE_LIST_OF_RESET_QUERY.filter(
    (e) => !(ignoreWhiteList ?? []).includes(e)
  )
  // Revalidate data for each QUERY_KEYS_FACTORY key
  Object.values(QUERY_KEYS_FACTORY).forEach((key) => {
    if (!whiteList.includes(key as never)) {
      queryClient.refetchQueries({ queryKey: [key] })
    }
  })
}

export const deleteQueryCaches = async (
  queryClient: QueryClient
): Promise<any> => {
  const cache = queryClient.getQueryCache()
  const keys = cache.getAll().map((query) => query.queryKey)
  keys.forEach((key) => {
    const ableToReset = !WHITE_LIST_OF_RESET_QUERY.includes(key[0] as never)
    if (ableToReset) {
      queryClient.removeQueries({ queryKey: key })
    }
  })
  return await sleep(0)
}