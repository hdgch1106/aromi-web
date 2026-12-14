"use client";

import { useState } from "react";

// Componente de CLIENTE: corre en el navegador, por eso puede usar useState y onClick.
// El resto de la página sigue siendo de servidor.
export default function FavoritoBoton() {
  const [esFavorito, setEsFavorito] = useState(false);

  return (
    <button onClick={() => setEsFavorito(!esFavorito)}>
      {esFavorito ? "★" : "☆"} Favorito
    </button>
  );
}
