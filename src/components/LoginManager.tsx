import React from "react";
import { useErrorBoundary } from "react-error-boundary";
import { LoginContext } from "./LoginContext";
import { LoginResource } from "../Resources";

type LoginManagerProps = {
    children: React.ReactNode;
}

export default  function LoginManager({ children }:LoginManagerProps){
    const[loginInfo, setLoginInfo] = React.useState<LoginResource | false | undefined>(undefined);
    const{ showBoundary } = useErrorBoundary();

    React.useEffect(()=>{
        (async () => {
            try{
                const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/login`, {
                    credentials: "include" as RequestCredentials
                });
                
                if(response.ok){
                    const data= await response.json();
                    setLoginInfo(data);
                } else {
                    throw new Error(`Login Status konnte nicht geladen werden(${response.status})`);
                } 
            }catch(error){
                showBoundary(error);
            }
        })();
    }, [showBoundary]);

    return (
        <LoginContext.Provider value={{loginInfo, setLoginInfo}}>
            {children}
        </LoginContext.Provider>
    );
}
