import { useEffect, useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { FaSave, FaTimes } from "react-icons/fa";
import { addProducto, updateProducto } from "../services/productosService.js";
import { subirImagen } from "../services/imgbb.js";
import { getImagen } from "../utils/helpers.js";

const vacio = { nombre: "", categoria: "", descripcion: "", precio: "", stock: "" };


export default function ProductForm({ producto, onSaved, onCancel }) {
  const editando = Boolean(producto);
  const [form, setForm] = useState(vacio);
  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [errores, setErrores] = useState({});
  const [errorApi, setErrorApi] = useState("");
  const [guardando, setGuardando] = useState(false);


  useEffect(() => {
    setForm(
      producto
        ? {
            nombre: producto.nombre,
            categoria: producto.categoria || "",
            descripcion: producto.descripcion || "",
            precio: String(producto.precio),
            stock: String(producto.stock),
          }
        : vacio
    );
    setFile(null);
    setFileKey((k) => k + 1);
    setErrores({});
    setErrorApi("");
  }, [producto]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrores({ ...errores, [e.target.name]: undefined });
  };

  const validar = () => {
    const e = {};
    if (form.nombre.trim().length < 3) e.nombre = "El nombre es obligatorio (mínimo 3 caracteres).";
    if (!form.precio || Number(form.precio) <= 0) e.precio = "El precio debe ser mayor a 0.";
    if (form.stock === "" || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
      e.stock = "El stock debe ser un número entero de 0 o más.";
    }
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length > 0) return;

    setGuardando(true);
    setErrorApi("");
    try {
      let imagen = producto?.imagen || "";
      if (file) imagen = await subirImagen(file);

      const data = {
        nombre: form.nombre.trim(),
        categoria: form.categoria.trim() || "General",
        descripcion: form.descripcion.trim(),
        precio: Number(form.precio),
        stock: Number(form.stock),
        imagen,
      };

      if (editando) await updateProducto(producto.id, data);
      else await addProducto(data);

      onSaved(editando ? "Producto actualizado correctamente." : "Producto agregado correctamente.");
      if (!editando) {
        setForm(vacio);
        setFile(null);
        setFileKey((k) => k + 1);
      }
    } catch (err) {
      console.error(err);
      setErrorApi(err.message || "No se pudo guardar el producto. Intentá de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <h3 className="h5 mb-3">{editando ? "Editar producto" : "Agregar nuevo producto"}</h3>

      <Form.Group className="mb-3" controlId="pf-nombre">
        <Form.Label>Nombre *</Form.Label>
        <Form.Control name="nombre" value={form.nombre} onChange={handleChange} isInvalid={!!errores.nombre} placeholder="Ej: Teclado mecánico" />
        <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="pf-categoria">
        <Form.Label>Categoría</Form.Label>
        <Form.Control name="categoria" value={form.categoria} onChange={handleChange} placeholder="Ej: Periféricos" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="pf-descripcion">
        <Form.Label>Descripción</Form.Label>
        <Form.Control as="textarea" rows={2} name="descripcion" value={form.descripcion} onChange={handleChange} />
      </Form.Group>

      <div className="row">
        <Form.Group className="col-6 mb-3" controlId="pf-precio">
          <Form.Label>Precio *</Form.Label>
          <Form.Control type="number" name="precio" value={form.precio} onChange={handleChange} isInvalid={!!errores.precio} placeholder="Ej: 95000" />
          <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="col-6 mb-3" controlId="pf-stock">
          <Form.Label>Stock *</Form.Label>
          <Form.Control type="number" name="stock" value={form.stock} onChange={handleChange} isInvalid={!!errores.stock} placeholder="Ej: 5" />
          <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
        </Form.Group>
      </div>

      <Form.Group className="mb-3" controlId="pf-imagen">
        <Form.Label>Imagen</Form.Label>
        <Form.Control key={fileKey} type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} />
        {(file || producto) && (
          <img
            src={file ? URL.createObjectURL(file) : getImagen(producto, 200, 150)}
            alt="Vista previa"
            className="mt-2 rounded"
            style={{ width: 120 }}
          />
        )}
      </Form.Group>

      {errorApi && <Alert variant="danger">{errorApi}</Alert>}

      <div className="d-flex gap-2">
        <Button type="submit" variant="primary" disabled={guardando}>
          {guardando ? <Spinner size="sm" animation="border" className="me-2" /> : <FaSave className="me-2" />}
          {guardando ? "Guardando..." : "Guardar producto"}
        </Button>
        {editando && (
          <Button variant="outline-secondary" onClick={onCancel} disabled={guardando}>
            <FaTimes className="me-1" />
            Cancelar
          </Button>
        )}
      </div>
    </Form>
  );
}
