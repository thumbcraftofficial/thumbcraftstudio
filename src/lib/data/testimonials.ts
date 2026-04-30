export interface Testimonial {
  id: number;
  name: string;
  niche: string;
  subscribers: string;
  rating: number;
  quote: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Consumer Tech Review",
    niche: "Tech Reviews",
    subscribers: "850K",
    rating: 5,
    quote: "I didn’t expect crazy results, but after switching to their thumbnails my CTR went from around 5% to 7.5% in a few weeks. Not viral overnight, but definitely consistent growth.",
    image: "/assets/testimonials/client-1.jpg"
  },
  {
    id: 2,
    name: "Pratik Jain Vlogs",
    niche: "Lifestyle & Vlog",
    subscribers: "1.2M",
    rating: 5,
    quote: "We tested 3 thumbnails on one video. Their version outperformed mine by a noticeable margin. That’s when I realized I was leaving views on the table.",
    image: "/assets/testimonials/client-2.jpg"
  },
  {
    id: 3,
    name: "Dattrax Plays",
    niche: "Gaming",
    subscribers: "2.1M",
    rating: 5,
    quote: "Thumbcraft doesn't just design thumbnails - they engineer clicks. The psychology behind every design decision is incredible.",
    image: "/assets/testimonials/client-3.jpg"
  },
  {
    id: 4,
    name: "Aman Dhattarwal",
    niche: "Finance & Education",
    subscribers: "420K",
    rating: 5,
    quote: "I’ve worked with a few designers before, but this felt more structured. They asked about my audience, niche, even past CTR data. That stood out.",
    image: "/assets/testimonials/client-4.jpg"
  },
  {
    id: 5,
    name: "Prakhar Gupta",
    niche: "Podcast",
    subscribers: "680K",
    rating: 5,
    quote: "Turnaround time was quick and revisions were smooth. Not every design was perfect on the first try, but they kept improving it until it clicked.",
    image: "/assets/testimonials/client-5.jpg"
  },
  {
    id: 6,
    name: "Alina Merkel",
    niche: "Lifestyle & Travel",
    subscribers: "950K",
    rating: 5,
    quote: "Biggest difference for me was consistency. My thumbnails now actually look like a brand instead of random designs. CTR improved slowly but steadily.",
    image: "/assets/testimonials/client-6.jpg"
  }
];
