import { Helmet } from "react-helmet-async";

// Cambia el <title> y la meta description de cada página
export default function Seo({ title, description = "Mi Tienda: tecnología y periféricos al mejor precio." }) {
  return (
    <Helmet>
      <title>{title ? `${title} | Mi Tienda` : "Mi Tienda"}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title || "Mi Tienda"} />
      <meta property="og:description" content={description} />
    </Helmet>
  );
}
