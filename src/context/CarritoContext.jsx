import { createContext, useContext, useEffect, useState } from "react";

const CarritoContext = createContext();

export const useCarrito = () => useContext(CarritoContext);

const leerCarrito = () => {
  try {
    return JSON.parse(localStorage.getItem("carrito")) || [];
  } catch {
    return [];
  }
};

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(leerCarrito);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto, cantidad = 1) => {
    setCarrito((prev) => {
      const existente = prev.find((p) => p.id === producto.id);
      if (existente) {
        const nueva = Math.min(existente.cantidad + cantidad, producto.stock);
        return prev.map((p) => (p.id === producto.id ? { ...p, cantidad: nueva } : p));
      }
      const { id, nombre, precio, imagen, stock } = producto;
      return [...prev, { id, nombre, precio, imagen, stock, cantidad }];
    });
  };

  const eliminarDelCarrito = (id) => setCarrito((prev) => prev.filter((p) => p.id !== id));
  const vaciarCarrito = () => setCarrito([]);

  const cantidadTotal = carrito.reduce((acc, p) => acc + p.cantidad, 0);
  const precioTotal = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        addToCart: agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito,
        cantidadTotal,
        precioTotal,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}
