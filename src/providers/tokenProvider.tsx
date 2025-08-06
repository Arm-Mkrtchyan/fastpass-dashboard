import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useAccount } from 'wagmi';

interface ISession {
  token: string;
  address: `0x${string}`;
}

interface ITokenContext {
  token: string | null;
  saveToken: (newToken: string) => void;
  clearToken: () => void;
}

const TokenContext = createContext<ITokenContext>({
  token: null,
  saveToken: () => {},
  clearToken: () => {},
});

export const TokenProvider = ({ children }: { children: React.ReactNode }) => {
  const { address, isConnected } = useAccount();
  const [token, setToken] = useState<string | null>(null);

  const clearToken = useCallback(() => {
    setToken(null);
    localStorage.removeItem('app_session');
  }, []);

  useEffect(() => {
    if (isConnected && address) {
      const storedSession = localStorage.getItem('app_session');
      if (storedSession) {
        const session: ISession = JSON.parse(storedSession);
        if (session.address === address) {
          setToken(session.token);
        } else {
          clearToken();
        }
      }
    }
  }, [address, isConnected, clearToken]);

  const saveToken = (newToken: string) => {
    if (address) {
      const session: ISession = { token: newToken, address };
      localStorage.setItem('app_session', JSON.stringify(session));
      setToken(newToken);
    }
  };

  return (
    <TokenContext.Provider value={{ token, saveToken, clearToken }}>
      {children}
    </TokenContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useToken = () => useContext(TokenContext);