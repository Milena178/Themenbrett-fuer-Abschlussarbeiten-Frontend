import { useParams } from "react-router";
import { ThemaResource } from "../Resources";
import React from "react";
import { getThema } from "../backend/api";
import { Thema } from "./Thema";

export function PageThema() {
    const { id } = useParams<{ id: string }>();
    const [thema, setThema] = React.useState<ThemaResource | null>(null);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!id) {
            return;
        }

        getThema(id)
            .then(data => {
                setThema(data);
            })
            .catch(err => {
                setError(err.message);
            })
    }, [id]);

    if (error) {
        return <div>Error: {error}</div>
    }

    if (!thema) {
        return <div>Laden...</div>
    }
    
    return (
        <Thema thema={thema} />
    );
}