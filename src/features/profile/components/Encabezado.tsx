import { plural } from "@/lib/plural";
import type { Perfil } from "../types";

// Nombre, distintivos y contadores del perfil
export default function Encabezado({ perfil }: { perfil: Perfil }) {
  return (
    <header>
      <h1>
        @{perfil.nickname}
        {perfil.isPremium && <span className="premium">Premium</span>}
      </h1>
      {/* Se compara con null: un && con el número 0 dibujaría un "0" */}
      {perfil.communityStreakRank !== null && (
        <p className="resumen">#{perfil.communityStreakRank} en rachas</p>
      )}
      <p className="resumen">
        {plural(perfil.followerCount, "seguidor", "seguidores")}
        {perfil.showCollection && ` · ${plural(perfil.perfumeCount, "perfume", "perfumes")}`} ·{" "}
        {perfil.followingCount} siguiendo
      </p>
    </header>
  );
}
