import { SITIO_URL } from "@/lib/config";
import type { Logro, Perfil } from "./types";

// Familias con ilustración. Las que no estén aquí no se muestran, igual que en la app.
const FAMILIAS: Record<string, { titulo: string; imagen: string; unidad?: string }> = {
  first_use: { titulo: "Primer aroma", imagen: "first-use" },
  streak: { titulo: "Racha", imagen: "streak", unidad: "días" },
  usage_days: { titulo: "Siempre vuelves", imagen: "usage-days" },
  exploration: { titulo: "Más allá de tu favorito", imagen: "exploration" },
  families: { titulo: "Pasaporte olfativo", imagen: "families", unidad: "familias" },
  signature: { titulo: "Tu firma olfativa", imagen: "signature" },
  first_combination: { titulo: "Primera combinación", imagen: "first-combination" },
  followers: { titulo: "Te siguen la pista", imagen: "followers", unidad: "seguidores" },
};

// Los seguidores cambian de ilustración según la meta
function nombreImagen(logro: Logro, base: string): string {
  if (logro.family !== "followers") return base;
  if (logro.target >= 100) return `${base}-100`;
  if (logro.target >= 50) return `${base}-50`;
  return base;
}

function fecha(dia: string): string {
  // En UTC para que no cambie de día según la zona horaria
  return new Intl.DateTimeFormat("es", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${dia}T00:00:00Z`),
  );
}

// Devuelve los logros destacados, ya listos para dibujar
export function logrosDestacados(achievements: Perfil["achievements"]) {
  if (!achievements) return [];

  return achievements.featuredCodes.flatMap((codigo) => {
    const logro = achievements.items.find((item) => item.code === codigo && item.unlocked);
    const familia = logro && FAMILIAS[logro.family];
    if (!logro || !familia) return [];

    return [
      {
        codigo: logro.code,
        titulo: familia.unidad
          ? `${familia.titulo} · ${logro.target} ${familia.unidad}`
          : familia.titulo,
        imagen: `${SITIO_URL}/assets/aromi-achievement-${nombreImagen(logro, familia.imagen)}.png`,
        obtenido: logro.earnedOn ? `Obtenido ${fecha(logro.earnedOn)}` : "Obtenido",
      },
    ];
  });
}
