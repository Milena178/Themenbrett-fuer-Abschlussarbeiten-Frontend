import { Route, Routes } from "react-router";
import { PageIndex } from "./components/PageIndex";
import { PageGebiet } from "./components/PageGebiet";
import { PageAdmin } from "./components/PageAdmin";
import { PageThema } from "./components/PageThema";
import { PagePrefs } from "./components/PagePrefs";
import { Button, Container, Navbar } from "react-bootstrap";
import { LinkContainer } from "./components/LinkContainer";
import React from "react";
import LoginDialog from "./components/LoginDialog";

export default function App() {
const [showLoginDialog, setShowLoginDialog] = React.useState(false);

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Header</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarNav" />
          <Navbar.Collapse id="navbarNav">
            <nav className="me-auto" />

            <LinkContainer to="/">
              <a className="navbar-text me-3">Home</a>
            </LinkContainer>

            <LinkContainer to="/admin">
              <a className="navbar-text me-3">Profs Verwalten</a>
            </LinkContainer>

            <LinkContainer to="/prefs">
              <a className="navbar-text me-3">Prefs</a>
            </LinkContainer>
          
            <Button type="button" variant="outline-warning" className="d-none d-lg-inline-block" onClick={()=> setShowLoginDialog(true)}>Login</Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <LoginDialog show={showLoginDialog} onHide={()=> setShowLoginDialog(false)}/>
        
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