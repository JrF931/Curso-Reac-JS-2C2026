import { useCallback, useEffect, useState } from "react";
import { getProductos } from "../services/productosService.js";

export default function useProductos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setProductos(await getProductos());
    } catch (err) {
      console.error(err);
      setError("No pudimos cargar los productos. Revisá tu conexión e intentá de nuevo.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { productos, loading, error, recargar: cargar };
}
