export type Business = {
  name: string;
  category: string;
  description: string;
  serviceArea: string;
  phone: string;
  website: string;
  image?: string;
  featured: boolean;
};

export const starterBusinessCategories = [
  "Plumbing",
  "Lawn Care",
  "Landscaping",
  "Tree Service",
  "Junk Removal",
  "Transportation",
  "Locksmith",
  "Tattoo Shop",
  "Restaurant",
  "Home Services",
  "Other",
] as const;

// Businesses are intentionally managed here for manual quality control.
// This structure is ready for future featured placements, sponsorships,
// local deal posts, and a public submission workflow.
export const businesses: Business[] = [];
