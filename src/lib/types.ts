export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  cover_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at?: string;
};

export type PortfolioItem = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  year: string | null;
  summary: string | null;
  content: string | null;
  cover_url: string | null;
  link_url: string | null;
  sort_order: number;
  published: boolean;
};

export type Resource = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  url: string | null;
  cta: string | null;
  sort_order: number;
  published: boolean;
};

export type Recommendation = {
  id: string;
  name: string;
  category: string | null;
  description: string | null;
  image_url: string | null;
  affiliate_url: string | null;
  platform: string | null;
  price_label: string | null;
  sort_order: number;
  published: boolean;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type Book = {
  id: string;
  title: string;
  author: string | null;
  cover_url: string | null;
  review: string | null;
  rating: number | null;
  link_url: string | null;
  sort_order: number;
  published: boolean;
};
