import { useAccount } from 'wagmi'
import { useQuery } from '@tanstack/react-query'
import { API_URL, CHECKIN_ENDPOINT, QUERY_KEYS_FACTORY } from '@/utils/constants'
import { useToken } from "@/providers/tokenProvider";

export const useCheckinTicket = (data) => {
  const { address } = useAccount()
  const { token } = useToken()
  return useQuery({
    queryKey: QUERY_KEYS_FACTORY.CHECKIN_TICKET(address!),
    queryFn: async () => {
      const response = await fetch(
        `${ API_URL }${ CHECKIN_ENDPOINT }`,
        {
          body: JSON.stringify(data),
          method: 'POST',
          headers: { 'x-api-key': token! }
        }
      )
      if (!response.ok) {
        throw new Error('Failed to checkin ticket')
      }
      return await response.json()
    },
    enabled: !!address && !!token && !!data
  })
}
