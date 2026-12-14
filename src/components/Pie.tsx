import { SITIO_URL } from "@/lib/config";

export default function Pie() {
  return (
    <footer className="barra pie">
      <span>Aromi · Tu mundo de perfumes.</span>
      <nav>
        <a href={`${SITIO_URL}/privacidad/`}>Privacidad</a>
        <a href={`${SITIO_URL}/soporte/`}>Soporte</a>
      </nav>
    </footer>
  );
}
