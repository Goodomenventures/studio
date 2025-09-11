import ProductSearch from "@/components/product/ProductSearch";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-2">
          Search for Fabrics
        </h1>
        <p className="text-md sm:text-lg text-muted-foreground max-w-xl mx-auto">
          Enter an article number or scan a barcode to find fabric details instantly.
        </p>
      </div>
      <ProductSearch />
    </div>
  );
}
