export const formatPrecio = (n) => `$${Number(n).toLocaleString("es-AR")}`;


export const getImagen = (p, w = 400, h = 300) =>
  p.imagen || `https://picsum.photos/seed/${p.id}/${w}/${h}`;


export const normalizar = (texto = "") =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
