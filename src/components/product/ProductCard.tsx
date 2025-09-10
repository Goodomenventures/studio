import Image from "next/image";
import { Product } from "@/lib/products";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <Badge variant="outline" className="mb-2">{product.articleNo}</Badge>
        <CardTitle className="font-headline text-2xl mb-2">{product.name}</CardTitle>
        <CardDescription>
          A fine product available for you to purchase.
        </CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/50 p-6">
        <p className="text-2xl font-bold text-primary">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">{product.qty}</span> in stock
        </p>
      </CardFooter>
    </Card>
  );
}
