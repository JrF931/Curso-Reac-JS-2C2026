import { Link, NavLink, useNavigate } from "react-router-dom";
import { Nav, NavDropdown } from "react-bootstrap";
import { FaSignInAlt, FaSignOutAlt, FaTools, FaUserCircle } from "react-icons/fa";
import CartWidget from "./CartWidget.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function NavBar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <>
      <Nav className="me-auto">
        <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
        <Nav.Link as={NavLink} to="/productos">Productos</Nav.Link>
        {user && isAdmin && (
          <Nav.Link as={NavLink} to="/admin">
            <FaTools className="me-1" />
            Gestión
          </Nav.Link>
        )}
      </Nav>

      <Nav className="align-items-lg-center">
        <CartWidget />
        {user ? (
          <NavDropdown
            align="end"
            title={
              <span>
                <FaUserCircle className="me-1" />
                {user.displayName || user.email}
              </span>
            }
          >
            <NavDropdown.Item as={Link} to="/perfil">Mi perfil</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item onClick={handleLogout}>
              <FaSignOutAlt className="me-1" />
              Cerrar sesión
            </NavDropdown.Item>
          </NavDropdown>
        ) : (
          <Nav.Link as={NavLink} to="/login">
            <FaSignInAlt className="me-1" />
            Ingresar
          </Nav.Link>
        )}
      </Nav>
    </>
  );
}
