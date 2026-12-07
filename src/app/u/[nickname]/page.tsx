import { notFound } from "next/navigation";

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
      <p>
        {perfil.perfumeCount} perfumes · {perfil.followerCount} seguidores ·{" "}
        {perfil.followingCount} siguiendo
      </p>

      <h2>Su colección</h2>
      {perfil.collection.length === 0 && <p>Aún no hay perfumes visibles.</p>}
      <ul>
        {perfil.collection.map((perfume) => (
          <li key={perfume.perfumeId}>
            {perfume.name} · {perfume.brand}
          </li>
        ))}
      </ul>
    </main>
  );
}
