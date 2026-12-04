import { Modal, Button, Spinner } from "react-bootstrap";

export default function ConfirmModal({ show, titulo, mensaje, onConfirm, onCancel, loading }) {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>{titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{mensaje}</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel} disabled={loading}>Cancelar</Button>
        <Button variant="danger" onClick={onConfirm} disabled={loading}>
          {loading ? <Spinner size="sm" animation="border" /> : "Eliminar"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
