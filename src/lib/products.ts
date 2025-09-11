import { PlaceHolderImages } from "./placeholder-images";

export interface Product {
  id: string;
  articleNo: string;
  name: string;
  price: number;
  qty: number;
  description: string;
  image: string;
  imageHint: string;
  createdAt: string;
  updatedAt: string;
}

const productImages = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = { url: img.imageUrl, hint: img.imageHint };
  return acc;
}, {} as Record<string, { url: string, hint: string }>);

const initialMockProducts: Product[] = [
  {
    id: "prod_1",
    articleNo: "C-001",
    name: "Classic Cotton Twill",
    price: 12.50,
    qty: 500,
    description: "A durable and versatile cotton twill fabric, perfect for trousers, jackets, and upholstery. 150cm wide.",
    image: productImages["C-001"]?.url || "https://picsum.photos/seed/c001/600/400",
    imageHint: productImages["C-001"]?.hint || "cotton fabric",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "prod_2",
    articleNo: "S-001",
    name: "Mulberry Silk Charmeuse",
    price: 45.0,
    qty: 150,
    description: "A luxurious 100% mulberry silk with a beautiful drape and lustrous sheen. Ideal for blouses, dresses, and lingerie.",
    image: productImages["S-001"]?.url || "https://picsum.photos/seed/s001/600/400",
    imageHint: productImages["S-001"]?.hint || "silk fabric",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "prod_3",
    articleNo: "L-001",
    name: "Irish Linen",
    price: 28.75,
    qty: 220,
    description: "High-quality Irish linen that gets softer with every wash. Excellent for breathable summer shirts, dresses, and tableware.",
    image: productImages["L-001"]?.url || "https://picsum.photos/seed/l001/600/400",
    imageHint: productImages["L-001"]?.hint || "linen fabric",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    id: "prod_4",
    articleNo: "W-001",
    name: "Merino Wool Flannel",
    price: 35.0,
    qty: 180,
    description: "A soft, warm, and comfortable merino wool flannel, brushed for extra softness. Great for shirts, skirts, and winter accessories.",
    image: productImages["W-001"]?.url || "https://picsum.photos/seed/w001/600/400",
    imageHint: productImages["W-001"]?.hint || "wool fabric",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    id: "prod_5",
    articleNo: "P-001",
    name: "Polyester Georgette",
    price: 8.99,
    qty: 800,
    description: "A lightweight, sheer, and flowy polyester georgette. Wrinkle-resistant and perfect for creating layered garments, scarves, and overlays.",
    image: productImages["P-001"]?.url || "https://picsum.photos/seed/p001/600/400",
    imageHint: productImages["P-001"]?.hint || "polyester georgette",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const MOCK_PRODUCTS_STORAGE_KEY = 'mock_products';

export const getMockProducts = (): Product[] => {
    if (typeof window === 'undefined') {
        return initialMockProducts;
    }
    try {
        const storedProducts = localStorage.getItem(MOCK_PRODUCTS_STORAGE_KEY);
        if (storedProducts) {
            return JSON.parse(storedProducts);
        }
    } catch (e) {
        console.error("Failed to parse products from localStorage", e);
    }
    // If nothing in localStorage, initialize with default
    localStorage.setItem(MOCK_PRODUCTS_STORAGE_KEY, JSON.stringify(initialMockProducts));
    return initialMockProducts;
}

export const saveMockProducts = (products: Product[]) => {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(MOCK_PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
        console.error("Failed to save products to localStorage", e);
    }
}

export const mockProducts = getMockProducts();
