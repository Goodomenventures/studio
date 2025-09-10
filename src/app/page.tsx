import ProductSearch from "@/components/product/ProductSearch";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold text-primary mb-2">
          Find Your Perfect Product
        </h1>
        <p className="text-lg text-muted-foreground">
          Use our AI-powered search to find products by article number, even if you don't know the exact one.
        </p>
      </div>
      <ProductSearch />
    </div>
  );
}
