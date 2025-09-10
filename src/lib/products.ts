import { PlaceHolderImages } from "./placeholder-images";

export interface Product {
  id: string;
  articleNo: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  imageHint: string;
  createdAt: string;
  updatedAt: string;
}

const productImages = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = { url: img.imageUrl, hint: img.imageHint };
  return acc;
}, {} as Record<string, { url: string, hint: string }>);

export const mockProducts: Product[] = [
  {
    id: "prod_1",
    articleNo: "A101",
    name: "Modern Armchair",
    price: 299.99,
    qty: 15,
    image: productImages["A101"]?.url || "https://picsum.photos/seed/a101/600/400",
    imageHint: productImages["A101"]?.hint || "modern chair",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "prod_2",
    articleNo: "A102",
    name: "Minimalist Dining Table",
    price: 799.0,
    qty: 8,
    image: productImages["A102"]?.url || "https://picsum.photos/seed/a102/600/400",
    imageHint: productImages["A102"]?.hint || "wood table",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "prod_3",
    articleNo: "A103",
    name: "Sleek Desk Lamp",
    price: 89.5,
    qty: 32,
    image: productImages["A103"]?.url || "https://picsum.photos/seed/a103/600/400",
    imageHint: productImages["A103"]?.hint || "desk lamp",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    id: "prod_4",
    articleNo: "A104",
    name: "Comfy Neutral Sofa",
    price: 1250.0,
    qty: 5,
    image: productImages["A104"]?.url || "https://picsum.photos/seed/a104/600/400",
    imageHint: productImages["A104"]?.hint || "gray sofa",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    id: "prod_5",
    articleNo: "A105",
    name: "Tall Bookshelf",
    price: 450.0,
    qty: 12,
    image: productImages["A105"]?.url || "https://picsum.photos/seed/a105/600/400",
    imageHint: productImages["A105"]?.hint || "wood bookshelf",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
