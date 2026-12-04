import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar, Container } from "react-bootstrap";
import { FaStore } from "react-icons/fa";
import NavBar from "./NavBar.jsx";

export default function Header() {
  const [expanded, setExpanded] = useState(false);
  const { pathname } = useLocation();

  // Cierra el menú del celular al cambiar de página
  useEffect(() => setExpanded(false), [pathname]);

  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" sticky="top" expanded={expanded} onToggle={setExpanded}>
      <Container>
        {/* El logo vuelve al inicio */}
        <Navbar.Brand as={Link} to="/" aria-label="Ir al inicio">
          <FaStore className="me-2" />
          Mi Tienda
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" aria-label="Abrir menú" />
        <Navbar.Collapse id="menu-principal">
          <NavBar />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
