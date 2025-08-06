import { useAccount } from 'wagmi'
import { useQuery } from '@tanstack/react-query'
import { API_URL, HISTORY_ENDPOINT, QUERY_KEYS_FACTORY } from '@/utils/constants'
import { useToken } from "@/providers/tokenProvider";

export const useFetchHistory = () => {
  const { address } = useAccount()
  const { token } = useToken()

  return useQuery({
    queryKey: QUERY_KEYS_FACTORY.GET_HISTORY(address!),
    queryFn: async () => {
      const response = await fetch(
        `${ API_URL }${ HISTORY_ENDPOINT }`,
        {
          headers: { 'x-api-key': token! }
        }
      )
      if (!response.ok) {
        throw new Error('Failed to fetch history')
      }
      const historyData = await response.json()
      return historyData.data.filter(item => item.tx_hash)
    },
    enabled: !!address && !!token
  })
}
