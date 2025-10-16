
export interface Service {
  name: string;
  duration: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
