export const MEDIA = {
  therapy: "/mental_health1.jpg",
  brain: "/mental_health2.jpeg",
  reflection: "/mental_health3.jpeg",
  calm: "/mental_health4.png",
  authHero: "/auth-hero.png",
} as const;

export type MediaKey = keyof typeof MEDIA;
