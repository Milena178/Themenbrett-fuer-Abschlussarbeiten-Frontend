import React from "react";
import { LoginContext } from "../LoginContext";
import type { LoginResource } from "../Resources";

type LoginManagerProps = {
    children: React.ReactNode;
}

export default function LoginManager({ children }: LoginManagerProps) {
    const [login, setLogin] = React.useState<LoginResource | null>(null);

    React.useEffect(() => {
        (async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/login`, {
                    credentials: "include"
                });

                if (response.ok) {
                    const data = await response.json();
                    setLogin(data);
                } else if (response.status === 401) {
                    setLogin(null);
                } else {
                    throw new Error(`Login Status konnte nicht geladen werden (${response.status})`);
                }
            } catch (error) {
                console.error(error);
                setLogin(null);
            }
        })();
    }, []);

    return (
        <LoginContext.Provider value={{ login, setLogin }}>
            {children}
        </LoginContext.Provider>
    );
}

