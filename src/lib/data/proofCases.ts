export interface ProofCase {
  id: number;
  category: string;
  categoryIcon: string;
  beforeImage: string;
  afterImage: string;
  ctrBefore: string;
  ctrAfter: string;
  growth: string;
  explanation: string;
  annotations: string[];
}

export const proofCases: ProofCase[] = [
  {
    id: 1,
    category: "Gaming",
    categoryIcon: "🎮",
    beforeImage: "/assets/proof/gaming-before.jpg",
    afterImage: "/assets/proof/gaming-after.jpg",
    ctrBefore: "3.2%",
    ctrAfter: "8.7%",
    growth: "+171%",
    explanation: "Applied cinematic lighting, high-energy typography, and motion-blurred backgrounds to transform a flat asset into a viral gaming thumbnail.",
    annotations: ["Enhanced Lighting", "Visual Hierarchy", "High contrast"]
  },
  {
    id: 2,
    category: "Documentary",
    categoryIcon: "🎬",
    beforeImage: "/assets/proof/documentary-before.jpg",
    afterImage: "/assets/proof/documentary-after.jpg",
    ctrBefore: "2.8%",
    ctrAfter: "7.4%",
    growth: "+164%",
    explanation: "A high-stakes visual narrative designed to build immediate tension and curiosity.",
    annotations: ["Subject Isolation", "Visual Tension", "Layered Storytelling"]
  },
  {
    id: 3,
    category: "Finance",
    categoryIcon: "💰",
    beforeImage: "/assets/proof/finance-before.jpg",
    afterImage: "/assets/proof/finance-after.jpg",
    ctrBefore: "2.1%",
    ctrAfter: "6.8%",
    growth: "+223%",
    explanation: "Leveraged high-authority social proof and clean UI elements to turn a simple portrait into a high-converting finance thumbnail.",
    annotations: ["Social Proof Overlay", "Visual Authority", "Contextual Elements"]
  },
  {
    id: 4,
    category: "Digital Marketing",
    categoryIcon: "📈",
    beforeImage: "/assets/proof/digital-marketing-before.jpg",
    afterImage: "/assets/proof/digital-marketing-after.jpg",
    ctrBefore: "3.5%",
    ctrAfter: "8.2%",
    growth: "+134%",
    explanation: "Leveraged high-contrast storytelling and psychological triggers to transform a stock portrait into a high-performance growth thumbnail.",
    annotations: ["Comparison Framework", "Visual Depth", "Data Visualization"]
  },
  {
    id: 5,
    category: "Podcast",
    categoryIcon: "🎙️",
    beforeImage: "/assets/proof/podcast-before.jpg",
    afterImage: "/assets/proof/podcast-after.jpg",
    ctrBefore: "2.4%",
    ctrAfter: "7.1%",
    growth: "+195%",
    explanation: "Combined elite-level personal brands with high-energy composition to create a 'must-click' event thumbnail.",
    annotations: ["Visual Context", "Dynamic Centerpiece", "Symmetry & Framing"]
  },
  {
    id: 6,
    category: "Tech & Gadgets",
    categoryIcon: "📱",
    beforeImage: "/assets/proof/tech-before.jpg",
    afterImage: "/assets/proof/tech-after.jpg",
    ctrBefore: "3.8%",
    ctrAfter: "9.2%",
    growth: "+142%",
    explanation: "Combined high-impact product placement with 'curiosity-gap' storytelling to drive massive engagement for tech reviews",
    annotations: ["Emotional Amplification", "Visual Effects", "Feature-First Hook"]
  },
  {
    id: 7,
    category: "Vlog & Lifestyle",
    categoryIcon: "✨",
    beforeImage: "/assets/proof/vlog-before.jpg",
    afterImage: "/assets/proof/vlog-after.jpg",
    ctrBefore: "2.9%",
    ctrAfter: "7.8%",
    growth: "+169%",
    explanation: "Replaced a flat, monochromatic background with a multi-layered travel narrative to create an emotional 'end-of-year' hook.",
    annotations: ["Narrative Collage", "Color Grading", "Dynamic Elements"]
  }
];
