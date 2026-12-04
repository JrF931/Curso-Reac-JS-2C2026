import { NavLink } from "react-router-dom";
import { Nav, Badge } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import { useCarrito } from "../../context/CarritoContext.jsx";

export default function CartWidget() {
  const { cantidadTotal } = useCarrito();

  return (
    <Nav.Link as={NavLink} to="/carrito" aria-label={`Carrito, ${cantidadTotal} productos`}>
      <FaShoppingCart size={20} />
      <Badge bg="danger" pill className="ms-1">{cantidadTotal}</Badge>
    </Nav.Link>
  );
}