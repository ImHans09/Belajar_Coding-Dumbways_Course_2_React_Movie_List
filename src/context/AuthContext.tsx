import { createContext } from "react";

export type AuthContext = {
  token: string | null,
  login: (token: string) => void,
  logout: () => void
}

export const AuthContext = createContext<AuthContext | null>(null)