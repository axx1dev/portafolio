/*
  Projects data.

  - Add or edit a project by changing the PROJECTS array.
  - To show a real image, drop the file in /public/projects (e.g.
    /public/projects/gandhi.jpg) and set `image: "/projects/gandhi.jpg"`.
    Without `image`, the card shows a placeholder with the brand initials.
  - Images use next/image in a 16:9 area, so any size works; ~1280x720 is ideal.
*/

export type Project = {
  name: string;
  /** Short line under the name (industry / type of site). */
  sector: string;
  /** Optional override; defaults to DEFAULT_DESCRIPTION. */
  description?: string;
  /** Optional override; defaults to DEFAULT_CHIPS. */
  chips?: string[];
  accent: "cyan" | "violet";
  /** Optional path under /public, e.g. "/projects/gandhi.jpg". */
  image?: string;
  /** Optional highlight chip on the image, e.g. "10 BRANDS". */
  badge?: string;
};

export const DEFAULT_DESCRIPTION =
  "🛒 Plataforma de E-commerce basada en Microservicios";

// Stack from the CV; override per project with `chips` when it differs.
export const DEFAULT_CHIPS = ["React", "Next.js", "Node.js", "GraphQL"];

export const PROJECTS: Project[] = [
  { name: "Gandhi", sector: "Books & retail", accent: "cyan" },
  { name: "GS1", sector: "Standards & traceability", accent: "violet" },
  { name: "Lego", sector: "Toys & retail", accent: "cyan" },
  { name: "Juguetron", sector: "Toys & retail", accent: "violet" },
  { name: "Cloe", sector: "Footwear & fashion", accent: "cyan" },
  { name: "Bodesa", sector: "E-commerce", accent: "violet" },
  { name: "La Marina", sector: "E-commerce", accent: "cyan" },
  { name: "Mesa de regalos", sector: "Gift registry", accent: "violet" },
  {
    name: "Axo Group",
    sector: "Multi-brand retail",
    accent: "cyan",
    badge: "10 BRANDS",
  },
  { name: "Nadro", sector: "Pharma distribution", accent: "violet" },
  { name: "Farmatodo", sector: "Pharmacy", accent: "cyan" },
  { name: "Elektra", sector: "Retail & finance", accent: "violet" },
  { name: "Zucarmex", sector: "Sugar & food", accent: "cyan" },
];
