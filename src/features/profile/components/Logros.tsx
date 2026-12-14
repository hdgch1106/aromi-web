import Image from "next/image";
import { logrosDestacados } from "../logros";
import type { Perfil } from "../types";

export default function Logros({ achievements }: { achievements: Perfil["achievements"] }) {
  const logros = logrosDestacados(achievements);
  if (logros.length === 0) return null; // No dibuja nada

  return (
    <section>
      <h2>Logros destacados</h2>
      <ul className="coleccion">
        {logros.map((logro) => (
          <li key={logro.codigo} className="logro">
            {/* unoptimized: la imagen ya viene lista desde miaromi.app */}
            <Image src={logro.imagen} alt="" width={64} height={64} unoptimized />
            <div>
              <strong>{logro.titulo}</strong>
              <span className="marca">{logro.obtenido}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
