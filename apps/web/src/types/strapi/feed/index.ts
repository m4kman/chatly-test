export interface Feed {
  id: number;
  documentId: string;
  prompt: string;
  aspect_ratio: string;
  image: string;
  style_id: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: null;
  blurhash: string;
  locale: null;
  input_images: string[];
}
