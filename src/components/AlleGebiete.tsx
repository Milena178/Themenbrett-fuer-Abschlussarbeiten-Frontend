import { getAlleGebiete } from "../backend/api";
import type { GebietResource } from "../Resources";
import { GebietDescription } from "./GebietDescription";
import React from "react";
import { useLoginContext } from "../LoginContext";

export function AlleGebiete() {
  const { login } = useLoginContext();
  const [gebiete, setGebiete] = React.useState<GebietResource[]>([]);

  React.useEffect(() => {

    getAlleGebiete(login?.id)
      .then(data => {
        setGebiete(data);
      })
  }, [login]);

  return (
    <div>
      <h1>Alle Gebiete</h1>
      {gebiete.map(gebiet => (
        <GebietDescription key={gebiet.id} gebiet={gebiet} />
      ))}
    </div>
  );
} 
