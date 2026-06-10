//Básicamente, TypeScript necesita saber de antemano qué "forma" tienen tus datos. 
// types/index.ts es donde definís esas formas.

// ─── The Cat API ───────────────────────────────────────────
export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
}


// ─── Post enriquecido (CatImage + metadata simulada) ───────
export interface Post {
  id: string;
  imageUrl: string;
  width: number;
  height: number;
  username: string;
  userAvatar: string;
  caption: string;
  likes: number;
  liked: boolean;
  date: string;
  comments: Comment[];
}

// ─── Comentario ────────────────────────────────────────────
export interface Comment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  date: string;
}

// ─── Usuario logueado ──────────────────────────────────────
export interface User {
  username: string;
  fullName: string;
  avatar: string;
  bio: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
}

// ─── Vista activa de la app ────────────────────────────────
export type AppView = 'feed' | 'profile';