"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { fuzzyProductSearch } from "@/ai/flows/fuzzy-product-search";
import { getMockProducts, Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, QrCode, Search, ServerCrash } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import QrScanner from "./QrScanner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const searchSchema = z.object({
  searchTerm: z.string().min(1, "Please enter a search term."),
});

export default function ProductSearch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchResult, setSearchResult] = useState<Product | null>(null);
  const [isQrScannerOpen, setIsQrScannerOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      searchTerm: "",
    },
  });

  const performSearch = async (searchTerm: string) => {
    setLoading(true);
    setError(null);
    setSearchResult(null);
    try {
      const result = await fuzzyProductSearch({ searchTerm });
      const mockProducts = getMockProducts();
      const foundProduct = mockProducts.find(
        (p) => p.articleNo === result.articleNo
      );

      if (foundProduct) {
        setSearchResult(foundProduct);
        toast({
          title: "Fabric Found",
          description: `Displaying results for ${result.name}.`,
        });
      } else {
        setError(
          `Fabric with article number ${result.articleNo} found by AI but does not exist in our records.`
        );
        toast({
          title: "Fabric Not Found",
          description: `Fabric with article no. ${result.articleNo} not found in our records.`,
          variant: "destructive",
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to perform search: ${errorMessage}`);
      toast({
        title: "Search Failed",
        description: "Could not find a matching fabric. Please try another term.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (values: z.infer<typeof searchSchema>) => {
    await performSearch(values.searchTerm);
  };

  const handleQrScan = (decodedText: string) => {
    form.setValue("searchTerm", decodedText);
    setIsQrScannerOpen(false);
    performSearch(decodedText);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardContent className="p-4 sm:p-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSearch)}
              className="flex flex-col sm:flex-row items-start gap-2"
            >
              <FormField
                control={form.control}
                name="searchTerm"
                render={({ field }) => (
                  <FormItem className="flex-grow w-full">
                    <FormControl>
                      <Input
                        placeholder="e.g., C-001 or 'blue cotton'"
                        {...field}
                        className="text-base h-11"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-2 w-full sm:w-auto">
               <Button type="button" variant="outline" size="lg" onClick={() => setIsQrScannerOpen(true)} className="flex-grow sm:flex-grow-0">
                <QrCode className="h-5 w-5" />
                <span className="sr-only sm:not-sr-only sm:ml-2">Scan</span>
              </Button>
              <Button type="submit" disabled={loading} size="lg" className="flex-grow sm:flex-grow-0">
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Search className="h-5 w-5" />
                )}
                <span className="sr-only sm:not-sr-only sm:ml-2">Search</span>
              </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Dialog open={isQrScannerOpen} onOpenChange={setIsQrScannerOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan QR Code</DialogTitle>
            <DialogDescription>
              Point your camera at a QR code to search for a fabric.
            </DialogDescription>
          </DialogHeader>
          <QrScanner
            onScanSuccess={handleQrScan}
            onScanError={(error) => {
              toast({
                variant: 'destructive',
                title: 'QR Scan Error',
                description: error,
              });
            }}
          />
        </DialogContent>
      </Dialog>

      <div className="mt-8">
        {loading && (
          <div className="flex flex-col space-y-3">
             <Skeleton className="h-[250px] sm:h-[350px] w-full rounded-xl" />
             <div className="space-y-2">
               <Skeleton className="h-8 w-3/4" />
               <Skeleton className="h-4 w-1/2" />
               <Skeleton className="h-4 w-1/4" />
             </div>
          </div>
        )}
        {error && (
            <div className="text-center text-destructive flex flex-col items-center gap-4 p-4">
                <ServerCrash className="w-16 h-16"/>
                <p className="font-semibold text-lg">An Error Occurred</p>
                <p className="text-sm">{error}</p>
            </div>
        )}
        {searchResult && <ProductCard product={searchResult} />}
      </div>
    </div>
  );
}
