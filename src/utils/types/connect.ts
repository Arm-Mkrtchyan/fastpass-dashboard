import type { AddressType } from "@/utils/types/global";


export type IConnector = any & {
  name: string
  icon: string | React.ReactNode
}

export type ConnectChangeEvent = {
  accounts?: readonly AddressType[] | undefined
  chainId?: number | undefined
} & {
  uid: string
}
