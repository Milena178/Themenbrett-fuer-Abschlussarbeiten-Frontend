import { Link } from "react-router";
import type { ThemaResource } from "../Resources";
import { Button, Card } from "react-bootstrap";

type ThemaProps = {
    thema: ThemaResource;
}

export function Thema({ thema }: ThemaProps) {
    return (
        <Card className="mb-4 text-center border-dark" style={{ width: '35rem' }}>
            <Card.Body>
                <Card.Title>{thema.titel}</Card.Title>
                <Button variant="warning"><Link to={`/gebiet/${thema.gebiet}`}>Zrück zum Gebiet</Link></Button>
                <Card.Text className="text-muted/">Beschreibung: {thema.beschreibung}</Card.Text>
                <Card.Text className="text-muted/">Betreuer Name: {thema.betreuerName}</Card.Text>
                <Card.Text className="text-muted/">Literatur: {thema.literatur}</Card.Text>
                <Card.Text className="text-muted/">Abschluss: {thema.abschluss}</Card.Text>
                <Card.Text className="text-muted/">Status: {thema.status}</Card.Text>
                <Card.Text className="text-muted/">Update: {thema.updatedAt}</Card.Text>
            </Card.Body>
        </Card>
    )
}
