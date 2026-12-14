import { API_URL } from "@/lib/config";
import type { Perfil } from "../types";

// Devuelve null si el perfil no existe o es privado.
// Decidir qué mostrar en ese caso le toca a la página.
export async function obtenerPerfil(nickname: string): Promise<Perfil | null> {
  const respuesta = await fetch(`${API_URL}/users/${encodeURIComponent(nickname)}`, {
    cache: "no-store",
  });
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error("No se pudo cargar el perfil");
  const cuerpo = await respuesta.json();
  return cuerpo.data;
}
