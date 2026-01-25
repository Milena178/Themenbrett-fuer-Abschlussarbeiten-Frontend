import { getAlleGebiete } from "../backend/api";
import type { GebietResource } from "../Resources";
import { GebietDescription } from "./GebietDescription";
import React from "react";

export function AlleGebiete() {
  const [gebiete, setGebiete] = React.useState<GebietResource[]>([]);
  
  React.useEffect(() => {
    getAlleGebiete()
      .then(data => {
        setGebiete(data);
      })
  }, []);
  
  return (
    <div>
      <h1>Alle Gebiete</h1>
      {gebiete.map(gebiet => (
        <GebietDescription key={gebiet.id} gebiet={gebiet}/>
      ))}
    </div>
  );
}