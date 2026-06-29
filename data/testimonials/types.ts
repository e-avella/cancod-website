export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  image: {
    src: string;
    alt: string;
  };
  linkedIn?: string;
  tag?: string;
  source?: string;
  rating?: number;
  verified?: boolean;
}
