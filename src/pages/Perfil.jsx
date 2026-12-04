import { useNavigate } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import Seo from "../components/Seo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Perfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <section className="d-flex justify-content-center">
      <Seo title="Mi perfil" />
      <Card style={{ width: "100%", maxWidth: 420 }} className="text-center">
        <Card.Body>
          <FaUserCircle size={64} className="text-secondary mb-2" />
          <Card.Title>{user.displayName || "Usuario"}</Card.Title>
          <Card.Text className="mb-1">{user.email}</Card.Text>
          <Card.Text className="text-muted small">
            Cuenta creada el {new Date(user.metadata.creationTime).toLocaleDateString("es-AR")}
          </Card.Text>
          <Button variant="outline-danger" onClick={handleLogout}>
            <FaSignOutAlt className="me-2" />
            Cerrar sesión
          </Button>
        </Card.Body>
      </Card>
    </section>
  );
}
