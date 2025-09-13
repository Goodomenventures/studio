"use client";

import { useState, useEffect } from "react";
import { Product, getMockProducts, saveMockProducts } from "@/lib/products";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import ProductForm from "./ProductForm";
import { PlusCircle, MoreHorizontal, Pencil, Trash2, Download, Upload } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Badge } from "../ui/badge";
import CsvUploadDialog from "./CsvUploadDialog";
import Papa from "papaparse";

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [isCsvDialogOpen, setIsCsvDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setProducts(getMockProducts());
    setLoading(false);
  }, [])

  const updateProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    saveMockProducts(updatedProducts);
  }

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsFormDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormDialogOpen(true);
  };

  const handleDelete = (productId: string) => {
    const updatedProducts = products.filter((p) => p.id !== productId);
    updateProducts(updatedProducts);
    toast({
        title: "Product Deleted",
        description: "The fabric has been successfully removed.",
        variant: "destructive"
    });
  };

  const handleFormSubmit = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'description'> & {id?: string, description?: string}) => {
    if (editingProduct) {
      // Update
      const updatedProduct = { 
          ...editingProduct, 
          ...productData,
          description: productData.description || editingProduct.description,
          image: productData.image || editingProduct.image,
          imageHint: productData.imageHint || editingProduct.imageHint,
          updatedAt: new Date().toISOString()
      };
      const updatedProducts = products.map((p) => (p.id === editingProduct.id ? updatedProduct : p));
      updateProducts(updatedProducts);
      toast({
          title: "Product Updated",
          description: `Fabric ${productData.name} has been updated.`,
      });
    } else {
      // Create
      const newProduct: Product = {
        id: `prod_${Date.now()}`,
        name: productData.name,
        articleNo: productData.articleNo,
        price: productData.price,
        qty: productData.qty,
        description: productData.description || 'A high quality fabric.',
        image: productData.image || `https://picsum.photos/seed/${productData.articleNo}/600/400`,
        imageHint: productData.imageHint || "fabric textile",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedProducts = [newProduct, ...products];
      updateProducts(updatedProducts);
      toast({
        title: "Product Created",
        description: `Fabric ${productData.name} has been added.`,
    });
    }
    setIsFormDialogOpen(false);
    setEditingProduct(null);
  };
  
  const handleCsvUpload = (file: File) => {
    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
            const data = results.data as any[];
            let updatedCount = 0;
            let createdCount = 0;
            let errorCount = 0;
            
            const currentProducts = getMockProducts();
            const productMap = new Map(currentProducts.map(p => [p.articleNo, p]));

            data.forEach(row => {
                if (!row.articleNo) {
                    errorCount++;
                    return;
                }

                const existingProduct = productMap.get(row.articleNo);

                if (existingProduct) {
                    // Update existing product
                    const price = parseFloat(row.price);
                    const qty = parseInt(row.qty, 10);

                    existingProduct.name = row.name || existingProduct.name;
                    existingProduct.price = isNaN(price) ? existingProduct.price : price;
                    existingProduct.qty = isNaN(qty) ? existingProduct.qty : qty;
                    existingProduct.description = row.description || existingProduct.description;
                    existingProduct.image = row.image || existingProduct.image;
                    existingProduct.imageHint = row.imageHint || existingProduct.imageHint;
                    existingProduct.updatedAt = new Date().toISOString();
                    
                    productMap.set(row.articleNo, existingProduct);
                    updatedCount++;
                } else {
                    // Create new product
                    const price = parseFloat(row.price);
                    const qty = parseInt(row.qty, 10);
                    
                    if (!row.name || isNaN(price) || isNaN(qty)) {
                        errorCount++;
                        return;
                    }

                    const newProduct: Product = {
                        id: `prod_${Date.now()}_${row.articleNo}`,
                        articleNo: row.articleNo,
                        name: row.name,
                        price: price,
                        qty: qty,
                        description: row.description || 'A high quality fabric.',
                        image: row.image || `https://picsum.photos/seed/${row.articleNo}/600/400`,
                        imageHint: row.imageHint || "fabric textile",
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                    };
                    productMap.set(row.articleNo, newProduct);
                    createdCount++;
                }
            });

            const updatedProducts = Array.from(productMap.values());
            if(updatedCount > 0 || createdCount > 0) {
                updateProducts(updatedProducts);
            }

            toast({
                title: "CSV Import Complete",
                description: `${createdCount} created, ${updatedCount} updated, ${errorCount} rows with errors.`,
                duration: 5000,
            });
            setIsCsvDialogOpen(false);
        },
        error: (error) => {
            toast({
                title: "CSV Parsing Error",
                description: error.message,
                variant: "destructive",
            });
        },
    });
  };


  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold font-headline">Fabric Management</h1>
        </div>
        <div className="bg-card rounded-lg border shadow-sm p-4">
          <div className="h-96 w-full bg-muted animate-pulse rounded-md"></div>
        </div>
      </div>
    );
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-headline">Fabric Management</h1>
            <p className="text-muted-foreground mt-1">Here you can create, edit, and delete fabrics.</p>
        </div>
        <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
                <a href="/stock_template.csv" download>
                    <Download className="mr-2 h-4 w-4" /> Download Template
                </a>
            </Button>
            <Button onClick={() => setIsCsvDialogOpen(true)}>
                <Upload className="mr-2 h-4 w-4" /> Import from CSV
            </Button>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Fabric
            </Button>
        </div>
      </div>
      
      <div className="bg-card rounded-lg border shadow-sm">
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="hidden sm:table-cell w-[80px]">
                    Image
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Article No.</TableHead>
                <TableHead className="hidden lg:table-cell">Price/meter</TableHead>
                <TableHead className="hidden md:table-cell">Stock (m)</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {products.map((product) => (
                    <TableRow key={product.id}>
                        <TableCell className="hidden sm:table-cell">
                            <Image
                                alt={product.name}
                                className="aspect-square rounded-md object-cover"
                                height="64"
                                src={product.image}
                                width="64"
                                data-ai-hint={product.imageHint}
                            />
                        </TableCell>
                        <TableCell className="font-medium">
                          <div>{product.name}</div>
                          <div className="md:hidden text-sm text-muted-foreground mt-1">
                            <Badge variant="outline">{product.articleNo}</Badge>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                            <Badge variant="outline">{product.articleNo}</Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">${product.price.toFixed(2)}</TableCell>
                        <TableCell className="hidden md:table-cell">{product.qty}</TableCell>
                        <TableCell>
                        <AlertDialog>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button
                                    aria-haspopup="true"
                                    size="icon"
                                    variant="ghost"
                                >
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem onClick={() => handleEdit(product)}>
                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                </DropdownMenuItem>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the fabric
                                    <span className="font-bold"> {product.name}</span>.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(product.id)} className="bg-destructive hover:bg-destructive/90">
                                    Delete
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </div>

      <Dialog open={isFormDialogOpen} onOpenChange={setIsFormDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
                {editingProduct ? "Edit Fabric" : "Create Fabric"}
            </DialogTitle>
            <DialogDescription>
                {editingProduct ? "Update the details of your fabric." : "Add a new fabric to your inventory."}
            </DialogDescription>
          </DialogHeader>
          <ProductForm
            productToEdit={editingProduct}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>

      <CsvUploadDialog 
        isOpen={isCsvDialogOpen}
        onClose={() => setIsCsvDialogOpen(false)}
        onUpload={handleCsvUpload}
      />
    </div>
  );
}
