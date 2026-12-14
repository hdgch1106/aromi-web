// Forma del perfil público que devuelve la API
export type Perfil = {
  nickname: string;
  perfumeCount: number;
  followerCount: number;
  followingCount: number;
  collection: { perfumeId: string; name: string; brand: string }[];
  showCollection: boolean;
  favoritePerfume: { name: string; brand: string } | null;
};
