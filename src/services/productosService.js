import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase/config.js";

const productosRef = collection(db, "productos");

export const getProductos = async () => {
  const snap = await getDocs(productosRef);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getProducto = async (id) => {
  const snap = await getDoc(doc(db, "productos", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const addProducto = (data) => addDoc(productosRef, data);
export const updateProducto = (id, data) => updateDoc(doc(db, "productos", id), data);
export const deleteProducto = (id) => deleteDoc(doc(db, "productos", id));


export const cargarEjemplos = async () => {
  const res = await fetch("/productos.json");
  if (!res.ok) throw new Error("No se encontró productos.json");
  const data = await res.json();
  const batch = writeBatch(db);
  data.forEach(({ id, ...resto }) => batch.set(doc(productosRef), resto));
  await batch.commit();
};
