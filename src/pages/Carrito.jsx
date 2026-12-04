import { Link } from "react-router-dom";
import { Table, Button, Alert } from "react-bootstrap";
import { FaTrash, FaTrashAlt, FaShoppingBag } from "react-icons/fa";
import Seo from "../components/Seo.jsx";
import { useCarrito } from "../context/CarritoContext.jsx";
import { formatPrecio, getImagen } from "../utils/helpers.js";

export default function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, precioTotal } = useCarrito();

  if (carrito.length === 0) {
    return (
      <section className="text-center py-5">
        <Seo title="Carrito" />
        <h2>Tu carrito está vacío</h2>
        <Button as={Link} to="/productos" className="mt-3">
          <FaShoppingBag className="me-2" />
          Ir a comprar
        </Button>
      </section>
    );
  }

  return (
    <section>
      <Seo title="Carrito" />
      <h2 className="mb-3">Carrito</h2>

      <Table responsive hover className="align-middle">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cant.</th>
            <th>Subtotal</th>
            <th><span className="visually-hidden">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          {carrito.map((p) => (
            <tr key={p.id}>
              <td>
                <img src={getImagen(p, 80, 60)} alt="" width="56" height="42" className="rounded me-2" style={{ objectFit: "cover" }} />
                {p.nombre}
              </td>
              <td>{formatPrecio(p.precio)}</td>
              <td>{p.cantidad}</td>
              <td>{formatPrecio(p.precio * p.cantidad)}</td>
              <td>
                <Button variant="outline-danger" size="sm" aria-label={`Eliminar ${p.nombre}`} onClick={() => eliminarDelCarrito(p.id)}>
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h3 className="h4 mb-0">Total: {formatPrecio(precioTotal)}</h3>
        <div className="d-flex gap-2">
          <Button as={Link} to="/productos" variant="outline-primary">Seguir comprando</Button>
          <Button variant="danger" onClick={vaciarCarrito}>
            <FaTrashAlt className="me-1" />
            Vaciar carrito
          </Button>
        </div>
      </div>
      <Alert variant="info" className="mt-4 mb-0">La compra online no está habilitada en esta versión.</Alert>
    </section>
  );
}
