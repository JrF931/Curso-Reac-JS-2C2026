import { useMemo, useState } from "react";
import { Row, Col } from "react-bootstrap";
import Item from "./Item.jsx";
import Loading from "./Loading.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import SearchBar from "./SearchBar.jsx";
import Paginador from "./Paginador.jsx";
import Seo from "./Seo.jsx";
import useProductos from "../hooks/useProductos.js";
import { normalizar } from "../utils/helpers.js";

const POR_PAGINA = 6;

export default function ItemListContainer() {
  const { productos, loading, error, recargar } = useProductos();
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);


  const filtrados = useMemo(() => {
    const q = normalizar(busqueda.trim());
    if (!q) return productos;
    return productos.filter((p) => normalizar(`${p.nombre} ${p.categoria}`).includes(q));
  }, [productos, busqueda]);

  const totalPaginas = Math.ceil(filtrados.length / POR_PAGINA);
  const visibles = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  const handleBusqueda = (valor) => {
    setBusqueda(valor);
    setPagina(1); 
  };

  const handlePagina = (n) => {
    setPagina(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section>
      <Seo title="Productos" description="Mirá todo nuestro catálogo de productos de tecnología." />
      <h2 className="mb-3">Productos</h2>

      <SearchBar value={busqueda} onChange={handleBusqueda} />

      {loading && <Loading texto="Cargando productos..." />}
      {error && <ErrorMessage mensaje={error} onRetry={recargar} />}

      {!loading && !error && filtrados.length === 0 && (
        <p className="text-muted">
          {busqueda ? "No encontramos productos para tu búsqueda." : "Todavía no hay productos cargados."}
        </p>
      )}

      <Row xs={1} sm={2} lg={3} className="g-4">
        {visibles.map((p) => (
          <Col key={p.id}>
            <Item {...p} />
          </Col>
        ))}
      </Row>

      <Paginador paginaActual={pagina} totalPaginas={totalPaginas} onChange={handlePagina} />
    </section>
  );
}
