/**
 * Photos that flicker inside the "CS" letters of the launch intro (HeroIntro),
 * in order. Small copies (≤900 px wide WebP) live in public/intro/.
 */
export const introPhotos: string[] = Array.from({ length: 18 }, (_, i) => `/intro/${String(i + 1).padStart(2, '0')}.webp`)
