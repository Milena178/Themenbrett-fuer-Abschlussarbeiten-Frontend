import React from "react";
import { Button, Modal } from "react-bootstrap";
import { useLoginContext } from "../LoginContext";

type LoginDialogProps = {
    show: boolean;
    onHide: () => void;
}

export function LoginDialog({ show, onHide }: LoginDialogProps) {
    const [data, setData] = React.useState({ id: "", pass: "" });
    const [error, setError] = React.useState("");
    const context = useLoginContext();

    function update(e: React.ChangeEvent<HTMLInputElement>) {
        setData({ ...data, [e.target.name]: e.target.value });
    }

    async function onLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ campusID: data.id, password: data.pass })
            });

            if (response.ok) {
                const loginData = await response.json();
                context.setLogin(loginData);
                setData({ id: "", pass: "" });
                onHide();
            } else {
                setError("Login fehlgeschlagen");
            }
        } catch {
            setError("Verbindungsfehler");
        }
    }

    function onCancel() {
        setData({ id: "", pass: "" });
        setError("");
        onHide();
    }

    return (
        <Modal backdrop="static" show={show} centered onHide={onHide}>
            <form onSubmit={onLogin}>
                <Modal.Header closeButton>
                    <Modal.Title>Login</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <div className="mb-3">
                        <label className="form-label w-100">
                            Campus ID:
                            <input type="text" name="id" className="form-control" value={data.id} onChange={update} autoComplete="username" />
                        </label>
                    </div>
                    <div className="mb-3">
                        <label className="form-label w-100">
                            Passwort:
                            <input type="password" name="pass" className="form-control" value={data.pass} onChange={update} autoComplete="off" />
                        </label>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onCancel}>Abbrechen</Button>
                    <Button variant="primary" type="submit">OK</Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
}

export default LoginDialog;

