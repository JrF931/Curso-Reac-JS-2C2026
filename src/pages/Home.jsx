import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import styled from "styled-components";
import { FaShoppingBag } from "react-icons/fa";
import Seo from "../components/Seo.jsx";

const Hero = styled.section`
  text-align: center;
  padding: 4rem 1rem;
  border-radius: 12px;
  color: #fff;
  background: linear-gradient(135deg, #1e2a4a, #2f4079);

  h2 { font-size: clamp(1.8rem, 5vw, 3rem); }
`;

export default function Home() {
  return (
    <Hero>
      <Seo title="Inicio" description="Tecnología y periféricos al mejor precio. Mirá nuestro catálogo." />
      <h2>¡Bienvenido/a a Mi Tienda!</h2>
      <p className="lead">Encontrá los mejores productos de tecnología.</p>
      <Button as={Link} to="/productos" variant="light" size="lg">
        <FaShoppingBag className="me-2" />
        Ver productos
      </Button>
    </Hero>
  );
}
