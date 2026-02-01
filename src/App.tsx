import { Route, Routes, useNavigate } from "react-router";
import { PageIndex } from "./components/PageIndex";
import { PageGebiet } from "./components/PageGebiet";
import { PageAdmin } from "./components/PageAdmin";
import { PageThema } from "./components/PageThema";
import { PagePrefs } from "./components/PagePrefs";
import { Button, Container, Navbar } from "react-bootstrap";
import { LinkContainer } from "./components/LinkContainer";
import React from "react";
import { LoginDialog } from "./components/LoginDialog";
import LoginManager from "./components/LoginManager";
import { useLoginContext } from "./LoginContext";

function AppContent() {
  const { login, setLogin } = useLoginContext();
  const [showLoginDialog, setShowLoginDialog] = React.useState(false);
  const navigate = useNavigate();

  async function onLogout() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/login`, {
        method: "DELETE",
        credentials: "include"
      });

      if (response.ok || response.status === 401) {
        setLogin(null);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Header</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarNav" />
          <Navbar.Collapse id="navbarNav">
            <nav className="me-auto" />
            <LinkContainer to="/">
              <a className="navbar-text me-3">Übersicht</a>
            </LinkContainer>
            {login && (
              <LinkContainer to="/prefs">
                <a className="navbar-text me-3">Prefs</a>
              </LinkContainer>
            )}
            {login && login.role === "a" && (
              <LinkContainer to="/admin">
                <a className="navbar-text me-3">Admin</a>
              </LinkContainer>
            )}
            {login ? (
              <Button type="button" variant="outline-warning" className="d-none d-lg-inline-block" onClick={onLogout}>Logout</Button>
            ) : (
              <Button type="button" variant="outline-warning" className="d-none d-lg-inline-block" onClick={() => setShowLoginDialog(true)}>Login</Button>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <LoginDialog show={showLoginDialog} onHide={() => setShowLoginDialog(false)} />
      <Routes>
        <Route path="/" element={<PageIndex />} />
        <Route path="/gebiet/:id" element={<PageGebiet />} />
        <Route path="/thema/:id" element={<PageThema />} />
        <Route path="/admin" element={<PageAdmin />} />
        <Route path="/prefs" element={<PagePrefs />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <LoginManager>
      <AppContent />
    </LoginManager>
  );
}