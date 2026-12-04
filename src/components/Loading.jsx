import { Spinner } from "react-bootstrap";

export default function Loading({ texto = "Cargando..." }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5" role="status">
      <Spinner animation="border" variant="primary" />
      <span className="mt-2 text-muted">{texto}</span>
    </div>
  );
}
