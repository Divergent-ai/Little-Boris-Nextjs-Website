export const siteConfig = {
  name: "Little Boris",
  description:
    "The official after-stream clubhouse for Little Boris: comedy, chaos, challenges and community.",
  legalName: "Little Boris Media",
  location: "United Kingdom",
  streamUrl:
    process.env.NEXT_PUBLIC_STREAM_URL || "https://www.tiktok.com/@littleboris",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://www.instagram.com/littleboris",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@littleboris.co.uk",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/playground", label: "Playground" },
  { href: "/members", label: "Members" },
] as const;
