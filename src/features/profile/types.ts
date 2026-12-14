// Forma del perfil público que devuelve la API
export type Logro = {
  code: string;
  family: string;
  target: number;
  unlocked: boolean;
  earnedOn: string | null;
};

export type Perfil = {
  nickname: string;
  perfumeCount: number;
  followerCount: number;
  followingCount: number;
  collection: { perfumeId: string; name: string; brand: string }[];
  showCollection: boolean;
  isPremium: boolean;
  communityStreakRank: number | null;
  achievements?: { featuredCodes: string[]; items: Logro[] };
  favoritePerfume: { name: string; brand: string } | null;
};
