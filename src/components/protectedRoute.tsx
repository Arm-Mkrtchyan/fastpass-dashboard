import { JSX, PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { ROUTE_PATHS } from '@/utils/constants';
import { useCheckUserAddress } from "@/hooks/queries/useCheckUserAddress.ts";
import type { AddressType } from "@/utils/types/global.ts";
import { useToken } from "@/providers/tokenProvider";

export const ProtectedRoute = ({ children }: PropsWithChildren): JSX.Element => {
  const { isConnected, address} = useAccount();
  const { data: isAgent } = useCheckUserAddress(address as AddressType)
  const { token } = useToken()

  if (!isConnected || !isAgent || !token) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
  }

  return children;
};
