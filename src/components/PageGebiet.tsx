import { useParams } from "react-router";
import { GebietResource } from "../Resources";
import React from "react";
import { getGebiet } from "../backend/api";
import { Gebiet } from "./Gebiet";

export function PageGebiet() {
    const { id } = useParams<{ id: string }>();
    const [gebiet, setGebiet] = React.useState<GebietResource | null>(null);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!id) {
            return;
        }

        getGebiet(id)
            .then(data => {
                setGebiet(data);
            })
            .catch(err => {
                setError(err.message);
            })
    }, [id]);

    if (error) {
        return <div>Error: {error}</div>
    }
    if (!gebiet) {
        return <div>Laden...</div>
    }

    return (
        <Gebiet gebiet={gebiet} />
    );
}

