import ProductSearch from "@/components/product/ProductSearch";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-2">
          Search for the Fabric
        </h1>
        <p className="text-md sm:text-lg text-muted-foreground max-w-xl mx-auto">
          Fill the box with article no. or Scan the Barcode.
        </p>
      </div>
      <ProductSearch />
    </div>
  );
}
