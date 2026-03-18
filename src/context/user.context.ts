import { createContext } from 'react';

export type UserContextType = {
  username: string;
  setUsername: (username: string) => void;
  token: string | null;
  setToken: (token: string | null) => void;
};

export const UserContext = createContext<UserContextType>({
  username: '',
  setUsername: () => {},
  token: '',
  setToken: () => {},
});
