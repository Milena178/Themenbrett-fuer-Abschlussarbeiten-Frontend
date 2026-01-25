import { Link } from "react-router";
import { GebietResource } from "../Resources";
import { Button, Card } from "react-bootstrap";

type GebietDescriptionProps = {
  gebiet: GebietResource;
}

export function GebietDescription({ gebiet }: GebietDescriptionProps) {
  return (
  
    <Card className="mb-4 text-center border-dark" style={{ width: '35rem' }}>
      <Card.Body>
        <Card.Title>{gebiet.name}</Card.Title>
        <Card.Text className="text-muted/">{gebiet.beschreibung}</Card.Text>
        <Card.Text className="text-muted/">{gebiet.public ? "public" : "private"}</Card.Text>
        <Card.Text className="text-muted/">{gebiet.closed ? "closed" : "open"}</Card.Text>
        <Card.Text className="text-muted/">{gebiet.verwalterName}</Card.Text>
        <Card.Text className="text-muted/">{gebiet.createdAt}</Card.Text>
        <Button variant="warning"><Link to={`/gebiet/${gebiet.id}`}>Details</Link></Button>
      </Card.Body>
    </Card>
  );
}