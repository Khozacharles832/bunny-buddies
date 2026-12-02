export const siteImages = {
  logo: "/images/logo.webp",
  favicon: "/images/favicon.svg",
  hero: "/images/community/outdoor-adventure.webp",
  muddyPlay: "/images/community/outdoor-adventure.webp",
  placeholder: "/images/placeholder.webp",
  og: "/images/og-placeholder.webp",
  gallery: [
    "/images/gallery/gallery-1.webp",
    "/images/community/creative-learning.webp",
    "/images/community/art-and-craft.webp",
    "/images/community/our-team.webp",
    "/images/community/outdoor-adventure.webp",
  ],
  facilities: [
    "/images/community/outdoor-adventure.webp",
    "/images/gallery/gallery-1.webp",
    "/images/community/creative-learning.webp",
    "/images/community/art-and-craft.webp",
    "/images/community/our-team.webp",
  ],
};

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
