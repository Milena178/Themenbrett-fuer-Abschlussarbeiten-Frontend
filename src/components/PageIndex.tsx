import { Container } from "react-bootstrap";
import { AlleGebiete } from "./AlleGebiete";

export function PageIndex() {
    return (
        <div>
            <Container className="mb-4"/>
            <AlleGebiete/>
        </div>
    )
}