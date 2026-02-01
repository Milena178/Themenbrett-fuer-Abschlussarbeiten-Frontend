import { Link } from "react-router";
import { getAlleThemen } from "../backend/api";
import type { GebietResource, ThemaResource } from "../Resources";
import React from "react";
import { Button, Card } from "react-bootstrap";

type GebietProps = {
  gebiet: GebietResource;
}

export function Gebiet({ gebiet }: GebietProps) {
  const [alleThemen, setAlleThemen] = React.useState<ThemaResource[]>([]);

  React.useEffect(() => {
    if (!gebiet.id) {
      return;
    }

    getAlleThemen(gebiet.id)
      .then(data => {
        setAlleThemen(data);
      })
  }, [gebiet.id]);

  let answer = "undefined";
  if (gebiet.public === true) {
    answer = "Yes";
  } else if (gebiet.public === false) {
    answer = "No";
  }

  return (
    <Card className="mb-4 text-center border-dark" style={{ width: '35rem' }}>
      <Card.Body>
        <Card.Title>{gebiet.name}</Card.Title>
        <Button variant="warning"><Link to="/">Zurück zu Allen Gebieten</Link></Button>
        <Card.Text className="text-muted/">Beschreibung: {gebiet.beschreibung}</Card.Text>
        <Card.Text className="text-muted/">Themen Anzahl: {gebiet.anzahlThemen}</Card.Text>
        <Card.Text className="text-muted/">Verwalter Name: {gebiet.verwalterName}</Card.Text>
        <Card.Text className="text-muted/">Erstellt am: {gebiet.createdAt}</Card.Text>
        <Card.Text className="text-muted/">Public: {answer}</Card.Text>
        <Card.Title>Alle Themen</Card.Title>
        {alleThemen.map(thema => (
          <div key={thema.id}>
            <Card.Text className="text-muted/">{thema.titel}</Card.Text>
            <Button variant="warning"><Link to={`/thema/${thema.id}`}>Details</Link></Button>
          </div>
        ))}
      </Card.Body>
    </Card>

  )
}
