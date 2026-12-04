import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Row, Col, Button, Badge, Alert } from "react-bootstrap";
import { FaCartPlus, FaMinus, FaPlus, FaArrowLeft } from "react-icons/fa";
import Loading from "./Loading.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import Seo from "./Seo.jsx";
import { getProducto } from "../services/productosService.js";
import { useCarrito } from "../context/CarritoContext.jsx";
import { formatPrecio, getImagen } from "../utils/helpers.js";

export default function ItemDetailContainer() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCarrito();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  const cargar = async () => {
    setLoading(true);
    setError(null);
    try {
      setProducto(await getProducto(id));
    } catch (err) {
      console.error(err);
      setError("No pudimos cargar el producto. Intentá de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
    
  }, [id]);

  if (loading) return <Loading texto="Cargando producto..." />;
  if (error) return <ErrorMessage mensaje={error} onRetry={cargar} />;
  if (!producto) {
    return (
      <Alert variant="warning">
        Producto no encontrado. <Link to="/productos">Volver a productos</Link>
      </Alert>
    );
  }

  const handleAdd = () => {
    agregarAlCarrito(producto, cantidad);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  return (
    <section>
      <Seo title={producto.nombre} description={producto.descripcion} />
      <Row className="g-4">
        <Col md={6}>
          <img src={getImagen(producto, 600, 450)} alt={producto.nombre} className="img-fluid rounded w-100" />
        </Col>
        <Col md={6} className="d-flex flex-column gap-2">
          <h2>{producto.nombre}</h2>
          <div><Badge bg="secondary">{producto.categoria || "General"}</Badge></div>
          <p>{producto.descripcion}</p>
          <p className="fs-3 fw-bold mb-0">{formatPrecio(producto.precio)}</p>
          <p className="text-muted">Stock disponible: {producto.stock}</p>

          {producto.stock > 0 ? (
            <>
              <div className="d-flex align-items-center gap-3">
                <Button variant="outline-secondary" aria-label="Restar uno" onClick={() => setCantidad((c) => Math.max(1, c - 1))}>
                  <FaMinus />
                </Button>
                <span className="fs-5" aria-live="polite">{cantidad}</span>
                <Button variant="outline-secondary" aria-label="Sumar uno" onClick={() => setCantidad((c) => Math.min(producto.stock, c + 1))}>
                  <FaPlus />
                </Button>
              </div>
              <Button variant="primary" onClick={handleAdd}>
                <FaCartPlus className="me-2" />
                Agregar al carrito
              </Button>
              {agregado && <Alert variant="success" className="py-2 mb-0">Producto agregado al carrito.</Alert>}
            </>
          ) : (
            <Alert variant="danger">Este producto no tiene stock.</Alert>
          )}

          <Link to="/productos" className="mt-2">
            <FaArrowLeft className="me-1" />
            Volver a productos
          </Link>
        </Col>
      </Row>
    </section>
  );
}
