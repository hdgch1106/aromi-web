"use client";

import { useFavorito } from "../hooks/useFavorito";

// Componente de CLIENTE: solo dibuja el botón. La lógica está en el hook.
export default function FavoritoBoton({ perfumeId }: { perfumeId: string }) {
  const { esFavorito, alternar } = useFavorito(perfumeId);

  return <button onClick={alternar}>{esFavorito ? "★" : "☆"} Favorito</button>;
}
