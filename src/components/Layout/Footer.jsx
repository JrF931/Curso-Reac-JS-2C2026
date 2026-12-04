import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const equipo = [
  { nombre: "María García", rol: "Desarrollo Frontend", email: "MaríaGarcía@mitienda.com" },
  { nombre: "Joshua Fernandez", rol: "Diseño UX/UI", email: "JosFernandez@mitienda.com" },
  { nombre: "Carlos Rodríguez", rol: "Atención al cliente", email: "CarRodríguez@mitienda.com" },
];

const FooterWrap = styled.footer`
  background: #1e2a4a;
  color: #fff;
  padding: 2rem 0 1rem;
`;

const PersonaCard = styled.article`
  background: #2f4079;
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  height: 100%;

  img {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    margin-bottom: 0.5rem;
  }
  h4 { font-size: 1rem; margin: 0; }
  p { margin: 0; font-size: 0.9rem; }
  small { opacity: 0.8; word-break: break-all; }
`;

export default function Footer() {
  return (
    <FooterWrap>
      <Container>
        <Row className="g-4">
          <Col lg={4}>
            <h3 className="h5">Mi Tienda S.A.</h3>
            <p className="mb-1">Venta de tecnología y periféricos desde 2024.</p>
            <p className="mb-1"><FaMapMarkerAlt className="me-2" />Buenos Aires, Argentina</p>
            <p className="mb-0"><FaEnvelope className="me-2" />contacto@mitienda.com</p>
          </Col>

          <Col lg={8}>
            <h3 className="h5">Nuestro equipo</h3>
            <Row className="g-3">
              {equipo.map((p, i) => (
                <Col xs={12} sm={4} key={i}>
                  <PersonaCard>
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt={`Foto de ${p.nombre}`} />
                    <h4>{p.nombre}</h4>
                    <p>{p.rol}</p>
                    <small>{p.email}</small>
                  </PersonaCard>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <p className="text-center small mt-4 mb-0 opacity-75">
          © {new Date().getFullYear()} Mi Tienda. Todos los derechos reservados.
        </p>
      </Container>
    </FooterWrap>
  );
}
