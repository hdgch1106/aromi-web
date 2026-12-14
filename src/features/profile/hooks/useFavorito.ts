import { useSyncExternalStore } from "react";

const EVENTO = "favorito-cambiado";

// Avisa a React cuando el valor cambia, en esta pestaña (EVENTO) o en otra ("storage")
function suscribir(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

// El dato vive en localStorage (como shared_preferences), no en un useState
export function useFavorito(perfumeId: string) {
  const clave = `favorito:${perfumeId}`;
  const esFavorito = useSyncExternalStore(
    suscribir,
    () => localStorage.getItem(clave) === "1", // en el navegador
    () => false, // en el servidor no existe localStorage
  );

  function alternar() {
    if (esFavorito) localStorage.removeItem(clave);
    else localStorage.setItem(clave, "1");
    window.dispatchEvent(new Event(EVENTO));
  }

  return { esFavorito, alternar };
}
