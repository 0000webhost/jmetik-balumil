export type StoreProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string | null;
  price_mxn: number;
  image_urls: string[];
  stock: number;
};
