import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FavoritoBoton from "@/components/FavoritoBoton";
import { plural } from "@/lib/plural";

const API_URL = "https://api.miaromi.app/api/v1";

type Perfil = {
  nickname: string;
  perfumeCount: number;
  followerCount: number;
  followingCount: number;
  collection: { perfumeId: string; name: string; brand: string }[];
};

// Se ejecuta en el servidor: no necesita estados ni useEffect
async function obtenerPerfil(nickname: string): Promise<Perfil> {
  const respuesta = await fetch(`${API_URL}/users/${encodeURIComponent(nickname)}`, {
    cache: "no-store",
  });
  if (respuesta.status === 404) notFound();
  if (!respuesta.ok) throw new Error("No se pudo cargar el perfil");
  const cuerpo = await respuesta.json();
  return cuerpo.data;
}

// Define el título y la vista previa al compartir el enlace (WhatsApp, Google).
// El fetch se repite con los mismos datos que la página, y Next lo reutiliza.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ nickname: string }>;
}): Promise<Metadata> {
  const { nickname } = await params;
  const perfil = await obtenerPerfil(nickname);
  const descripcion = `${plural(perfil.perfumeCount, "perfume", "perfumes")} · ${plural(perfil.followerCount, "seguidor", "seguidores")} en Aromi`;

  return {
    title: `@${perfil.nickname} | Aromi`,
    description: descripcion,
    openGraph: {
      title: `@${perfil.nickname} | Aromi`,
      description: descripcion,
      type: "profile",
    },
  };
}

export default async function PerfilPage({
  params,
}: {
  params: Promise<{ nickname: string }>;
}) {
  const { nickname } = await params;
  const perfil = await obtenerPerfil(nickname);

  return (
    <main>
      <h1>@{perfil.nickname}</h1>
      <p className="resumen">
        {plural(perfil.perfumeCount, "perfume", "perfumes")} ·{" "}
        {plural(perfil.followerCount, "seguidor", "seguidores")} · {perfil.followingCount} siguiendo
      </p>

      <h2>Su colección</h2>
      {perfil.collection.length === 0 && <p>Aún no hay perfumes visibles.</p>}
      <ul className="coleccion">
        {perfil.collection.map((perfume) => (
          <li key={perfume.perfumeId} className="perfume">
            <div>
              <strong>{perfume.name}</strong>
              <span className="marca">{perfume.brand}</span>
            </div>
            <FavoritoBoton />
          </li>
        ))}
      </ul>
    </main>
  );
}
