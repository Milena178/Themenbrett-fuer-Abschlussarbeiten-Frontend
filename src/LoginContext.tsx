import React from "react";
import type { LoginResource } from "./Resources";

export interface LoginContextType {
    login: LoginResource | null;
    setLogin: (login: LoginResource | null) => void;
}

export const LoginContext = React.createContext<LoginContextType>({} as LoginContextType);

export const useLoginContext = () => React.useContext(LoginContext);