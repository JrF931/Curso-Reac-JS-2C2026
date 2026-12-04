import { useState } from "react";
import { Row, Col, Card, Table, Button, Alert, Spinner } from "react-bootstrap";
import { FaEdit, FaTrash, FaDatabase } from "react-icons/fa";
import Seo from "../components/Seo.jsx";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import ProductForm from "../components/ProductForm.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import useProductos from "../hooks/useProductos.js";
import { deleteProducto, cargarEjemplos } from "../services/productosService.js";
import { formatPrecio } from "../utils/helpers.js";

export default function Admin() {
  const { productos, loading, error, recargar } = useProductos();
  const [editando, setEditando] = useState(null);
  const [aBorrar, setABorrar] = useState(null);
  const [borrando, setBorrando] = useState(false);
  const [cargandoEjemplos, setCargandoEjemplos] = useState(false);
  const [aviso, setAviso] = useState(null); 

  const handleSaved = (texto) => {
    setAviso({ tipo: "success", texto });
    setEditando(null);
    recargar();
  };

  const confirmarBorrado = async () => {
    setBorrando(true);
    try {
      await deleteProducto(aBorrar.id);
      setAviso({ tipo: "success", texto: `Se eliminó "${aBorrar.nombre}".` });
      if (editando?.id === aBorrar.id) setEditando(null);
      recargar();
    } catch (err) {
      console.error(err);
      setAviso({ tipo: "danger", texto: "No se pudo eliminar el producto. Intentá de nuevo." });
    } finally {
      setBorrando(false);
      setABorrar(null);
    }
  };

  const handleEjemplos = async () => {
    setCargandoEjemplos(true);
    try {
      await cargarEjemplos();
      setAviso({ tipo: "success", texto: "Productos de ejemplo cargados." });
      recargar();
    } catch (err) {
      console.error(err);
      setAviso({ tipo: "danger", texto: "No se pudieron cargar los productos de ejemplo." });
    } finally {
      setCargandoEjemplos(false);
    }
  };

  return (
    <section>
      <Seo title="Gestión de productos" />
      <h2 className="mb-3">Gestión de productos</h2>

      {aviso && (
        <Alert variant={aviso.tipo} dismissible onClose={() => setAviso(null)}>
          {aviso.texto}
        </Alert>
      )}

      <Row className="g-4">
        <Col lg={4}>
          <Card>
            <Card.Body>
              <ProductForm producto={editando} onSaved={handleSaved} onCancel={() => setEditando(null)} />
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          {loading && <Loading texto="Cargando productos..." />}
          {error && <ErrorMessage mensaje={error} onRetry={recargar} />}

          {!loading && !error && productos.length === 0 && (
            <Alert variant="secondary" className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <span>Todavía no hay productos. Agregá uno o cargá los de ejemplo.</span>
              <Button variant="outline-primary" size="sm" onClick={handleEjemplos} disabled={cargandoEjemplos}>
                {cargandoEjemplos ? <Spinner size="sm" animation="border" /> : <FaDatabase className="me-1" />}
                Cargar ejemplos
              </Button>
            </Alert>
          )}

          {productos.length > 0 && (
            <Table responsive hover className="align-middle">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th><span className="visually-hidden">Acciones</span></th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{formatPrecio(p.precio)}</td>
                    <td>{p.stock}</td>
                    <td className="text-nowrap">
                      <Button variant="outline-primary" size="sm" className="me-2" aria-label={`Editar ${p.nombre}`} onClick={() => setEditando(p)}>
                        <FaEdit />
                      </Button>
                      <Button variant="outline-danger" size="sm" aria-label={`Eliminar ${p.nombre}`} onClick={() => setABorrar(p)}>
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Col>
      </Row>

      <ConfirmModal
        show={Boolean(aBorrar)}
        titulo="Eliminar producto"
        mensaje={`¿Seguro que querés eliminar "${aBorrar?.nombre}"? Esta acción no se puede deshacer.`}
        onConfirm={confirmarBorrado}
        onCancel={() => setABorrar(null)}
        loading={borrando}
      />
    </section>
  );
}
