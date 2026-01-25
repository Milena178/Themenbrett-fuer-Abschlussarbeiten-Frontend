import React from "react";
import { Button, Modal } from "react-bootstrap";

type LoginDialogProps = {
    show: boolean;
    onHide: () => void;
}

 export default function LoginDialog({ show, onHide }: LoginDialogProps) {
    const [data, setData] = React.useState({ id: "", pass: "" });

    function update(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        setData({ ...data, [e.target.name]: e.target.value });
    }

    async function onLogin(id: string, pass: string) {
        onHide();
    }

    function onCancel() { onHide(); }

    return (
        //keine eigene, über den Router zu adressierende Seite
        <Modal backdrop="static" show={show} centered onHide={onHide}>
            <form>
                <Modal.Header closeButton><Modal.Title>Login</Modal.Title></Modal.Header>

                <Modal.Body>
                    <label>Campus ID: <input type="text" name="id" onChange={update} /></label>
                    <label>Passwort: <input type="password" name="pass" onChange={update} /></label>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={onCancel}>Abbrechen</Button>
                    <Button variant="primary" onClick={() => onLogin(data.id, data.pass)}>OK</Button>
                </Modal.Footer>
            </form>
        </Modal>);
}