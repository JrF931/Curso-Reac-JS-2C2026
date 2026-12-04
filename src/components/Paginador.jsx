import { Pagination } from "react-bootstrap";

export default function Paginador({ paginaActual, totalPaginas, onChange }) {
  if (totalPaginas <= 1) return null;

  return (
    <Pagination className="justify-content-center mt-4" aria-label="Paginación de productos">
      <Pagination.Prev disabled={paginaActual === 1} onClick={() => onChange(paginaActual - 1)} />
      {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
        <Pagination.Item key={n} active={n === paginaActual} onClick={() => onChange(n)}>
          {n}
        </Pagination.Item>
      ))}
      <Pagination.Next disabled={paginaActual === totalPaginas} onClick={() => onChange(paginaActual + 1)} />
    </Pagination>
  );
}
