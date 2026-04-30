export interface CategoryThumbnail {
  id: number;
  before: string;
  after: string;
  ctrImprovement: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  thumbnails: CategoryThumbnail[];
}

const categoryNames: { id: string; name: string; slug: string; icon: string }[] = [
  { id: "digital-marketing", name: "Digital Marketing", slug: "digital-marketing", icon: "📈" },
  { id: "documentary", name: "Documentary", slug: "documentary", icon: "🎬" },
  { id: "finance-trading", name: "Finance & Trading", slug: "finance-trading", icon: "💰" },
  { id: "gaming", name: "Gaming", slug: "gaming", icon: "🎮" },
  { id: "podcast", name: "Podcast", slug: "podcast", icon: "🎙️" },
  { id: "tech-gadgets", name: "Tech & Gadgets", slug: "tech-gadgets", icon: "📱" },
  { id: "vlog-lifestyle", name: "Vlog & Lifestyle", slug: "vlog-lifestyle", icon: "✨" },
];

function generateThumbnails(categorySlug: string): CategoryThumbnail[] {
  const ctrImprovements = ["+127%", "+156%", "+89%", "+203%", "+145%", "+178%"];
  
  return Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    before: `/assets/categories/${categorySlug}/thumb-${i + 1}-before.jpg`,
    after: `/assets/categories/${categorySlug}/thumb-${i + 1}-after.jpg`,
    ctrImprovement: ctrImprovements[i]
  }));
}

export const categories: Category[] = categoryNames.map(cat => ({
  ...cat,
  thumbnails: generateThumbnails(cat.slug)
}));
