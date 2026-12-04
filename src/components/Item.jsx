import { Link } from "react-router-dom";
import { Card, Button, Badge } from "react-bootstrap";
import styled from "styled-components";
import { FaEye } from "react-icons/fa";
import { formatPrecio, getImagen } from "../utils/helpers.js";

const StyledCard = styled(Card)`
  height: 100%;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const Thumb = styled(Card.Img)`
  height: 200px;
  object-fit: cover;
`;


export default function Item({ id, nombre, precio, categoria, stock, imagen }) {
  return (
    <StyledCard>
      <Thumb variant="top" src={getImagen({ id, imagen })} alt={nombre} loading="lazy" />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h6">{nombre}</Card.Title>
        <div className="mb-2">
          <Badge bg="secondary">{categoria || "General"}</Badge>{" "}
          {stock <= 0 && <Badge bg="danger">Sin stock</Badge>}
        </div>
        <Card.Text className="fw-bold fs-5 mt-auto">{formatPrecio(precio)}</Card.Text>
        <Button as={Link} to={`/producto/${id}`} variant="primary">
          <FaEye className="me-1" />
          Ver detalle
        </Button>
      </Card.Body>
    </StyledCard>
  );
}
