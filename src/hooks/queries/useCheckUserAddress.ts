import type { AddressType } from "@/utils/types/global.ts";
import fastpassAbi from '@/abis/fastpass.json'
import { useReadContract } from "wagmi";


export const useCheckUserAddress = (
  userAddress: AddressType
) => {
  const { data: sss } = useReadContract({
    address: '0x78Bee7Bee82FcBAc0fE06694941DddfCA5059bb7',
    abi: fastpassAbi,
    functionName: 'fullTicketsOf',
    args: [userAddress],
    query: {
      enabled: !!userAddress
    },
  });
  console.log('sss -> ', sss)
  const { data, error, isLoading } = useReadContract({
    address: '0x78Bee7Bee82FcBAc0fE06694941DddfCA5059bb7',
    abi: fastpassAbi,
    functionName: 'isApprovedAgent',
    args: [userAddress],
    query: {
      enabled: !!userAddress, // Only run the query when userAddress exists
    },
  });
  if (error) {
    console.log('Error checking user address: ', error.message)
  }
  return { data, error, isLoading }
}