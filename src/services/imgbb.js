
export const subirImagen = async (file) => {
  const key = import.meta.env.VITE_IMGBB_KEY;
  if (!key) throw new Error("Falta configurar VITE_IMGBB_KEY.");

  const body = new FormData();
  body.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const data = await res.json();
  if (!data.success) throw new Error("No se pudo subir la imagen.");
  return data.data.url;
};
