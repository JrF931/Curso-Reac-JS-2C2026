import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";

export default function NotFound() {
  return (
    <section className="text-center py-5">
      <Seo title="Página no encontrada" />
      <h2>404 - Página no encontrada</h2>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}
