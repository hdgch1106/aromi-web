import type { Perfil } from "../types";
import FavoritoBoton from "./FavoritoBoton";

// Componente de servidor: solo muestra datos. Lo interactivo es el botón.
export default function PerfumeCard({ perfume }: { perfume: Perfil["collection"][number] }) {
  return (
    <li className="perfume">
      <div>
        <strong>{perfume.name}</strong>
        <span className="marca">{perfume.brand}</span>
      </div>
      <FavoritoBoton perfumeId={perfume.perfumeId} />
    </li>
  );
}
