import { Form, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ value, onChange }) {
  return (
    <InputGroup className="mb-4">
      <InputGroup.Text><FaSearch aria-hidden="true" /></InputGroup.Text>
      <Form.Control
        type="search"
        placeholder="Buscar productos..."
        aria-label="Buscar productos"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </InputGroup>
  );
}
