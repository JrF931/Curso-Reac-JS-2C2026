import { Alert, Button } from "react-bootstrap";
import { FaRedo } from "react-icons/fa";

export default function ErrorMessage({ mensaje, onRetry }) {
  return (
    <Alert variant="danger" className="d-flex flex-wrap justify-content-between align-items-center gap-2">
      <span>{mensaje}</span>
      {onRetry && (
        <Button variant="outline-danger" size="sm" onClick={onRetry}>
          <FaRedo className="me-1" />
          Reintentar
        </Button>
      )}
    </Alert>
  );
}
