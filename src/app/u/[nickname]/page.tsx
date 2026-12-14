import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContinuaEnApp from "@/features/profile/components/ContinuaEnApp";
import PerfumeCard from "@/features/profile/components/PerfumeCard";
import { obtenerPerfil } from "@/features/profile/api/obtenerPerfil";
import { plural } from "@/lib/plural";

// Define el título y la vista previa al compartir el enlace (WhatsApp, Google).
// El fetch se repite con los mismos datos que la página, y Next lo reutiliza.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ nickname: string }>;
}): Promise<Metadata> {
  const { nickname } = await params;
  const perfil = await obtenerPerfil(nickname);
  if (!perfil) notFound();
  const descripcion = `${plural(perfil.perfumeCount, "perfume", "perfumes")} · ${plural(perfil.followerCount, "seguidor", "seguidores")} en Aromi`;

  return {
    title: `@${perfil.nickname} | Aromi`,
    description: descripcion,
    // Son perfiles de personas: que los buscadores no los guarden
    robots: { index: false, follow: false },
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
  if (!perfil) notFound();

  return (
    <main>
      <h1>@{perfil.nickname}</h1>
      <p className="resumen">
        {plural(perfil.perfumeCount, "perfume", "perfumes")} ·{" "}
        {plural(perfil.followerCount, "seguidor", "seguidores")} · {perfil.followingCount} siguiendo
      </p>

      {/* La colección oculta tampoco debe revelar el favorito */}
      {perfil.showCollection && perfil.favoritePerfume && (
        <section>
          <h2>Su perfume favorito</h2>
          <strong>{perfil.favoritePerfume.name}</strong>
          <span className="marca">{perfil.favoritePerfume.brand}</span>
        </section>
      )}

      <h2>Su colección</h2>
      {!perfil.showCollection ? (
        <p>Esta persona comparte su perfil y mantiene su colección privada.</p>
      ) : perfil.collection.length === 0 ? (
        <p>Aún no hay perfumes visibles.</p>
      ) : (
        <ul className="coleccion">
          {perfil.collection.map((perfume) => (
            <PerfumeCard key={perfume.perfumeId} perfume={perfume} />
          ))}
        </ul>
      )}

      <ContinuaEnApp nickname={perfil.nickname} />
    </main>
  );
}
