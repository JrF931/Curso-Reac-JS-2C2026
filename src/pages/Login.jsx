import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Card, Form, Button, Alert, Nav, Spinner } from "react-bootstrap";
import { FaSignInAlt, FaUserPlus } from "react-icons/fa";
import Seo from "../components/Seo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const mensajeError = (code) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ya existe una cuenta con ese email.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/invalid-email":
      return "El email no es válido.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Probá de nuevo en unos minutos.";
    case "auth/network-request-failed":
      return "No hay conexión. Revisá tu internet.";
    default:
      return "Ocurrió un error. Intentá de nuevo.";
  }
};

export default function Login() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname || "/";

  const [modo, setModo] = useState("login"); 
  const [form, setForm] = useState({ nombre: "", email: "", password: "", confirmar: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  if (user) return <Navigate to={destino} replace />;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const cambiarModo = (m) => {
    setModo(m);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (modo === "registro") {
      if (form.nombre.trim().length < 2) return setError("Ingresá tu nombre.");
      if (form.password !== form.confirmar) return setError("Las contraseñas no coinciden.");
    }
    if (form.password.length < 6) return setError("La contraseña debe tener al menos 6 caracteres.");

    setCargando(true);
    try {
      if (modo === "login") await login(form.email, form.password);
      else await register(form.nombre.trim(), form.email, form.password);
      navigate(destino, { replace: true });
    } catch (err) {
      console.error(err);
      setError(mensajeError(err.code));
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="d-flex justify-content-center">
      <Seo title={modo === "login" ? "Ingresar" : "Crear cuenta"} />
      <Card style={{ width: "100%", maxWidth: 420 }}>
        <Card.Body>
          <Nav variant="pills" fill className="mb-3" activeKey={modo} onSelect={cambiarModo}>
            <Nav.Item><Nav.Link eventKey="login">Ingresar</Nav.Link></Nav.Item>
            <Nav.Item><Nav.Link eventKey="registro">Registrarme</Nav.Link></Nav.Item>
          </Nav>

          <Form onSubmit={handleSubmit} noValidate>
            {modo === "registro" && (
              <Form.Group className="mb-3" controlId="lg-nombre">
                <Form.Label>Nombre</Form.Label>
                <Form.Control name="nombre" value={form.nombre} onChange={handleChange} autoComplete="name" />
              </Form.Group>
            )}
            <Form.Group className="mb-3" controlId="lg-email">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="lg-password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control type="password" name="password" value={form.password} onChange={handleChange} autoComplete={modo === "login" ? "current-password" : "new-password"} required />
            </Form.Group>
            {modo === "registro" && (
              <Form.Group className="mb-3" controlId="lg-confirmar">
                <Form.Label>Repetir contraseña</Form.Label>
                <Form.Control type="password" name="confirmar" value={form.confirmar} onChange={handleChange} autoComplete="new-password" />
              </Form.Group>
            )}

            {error && <Alert variant="danger">{error}</Alert>}

            <Button type="submit" className="w-100" disabled={cargando}>
              {cargando ? (
                <Spinner size="sm" animation="border" />
              ) : modo === "login" ? (
                <><FaSignInAlt className="me-2" />Ingresar</>
              ) : (
                <><FaUserPlus className="me-2" />Crear cuenta</>
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </section>
  );
}
