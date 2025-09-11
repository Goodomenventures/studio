"use client";

import { useState } from "react";
import { Product, mockProducts } from "@/lib/products";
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
import { PlusCircle, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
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

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
    toast({
        title: "Product Deleted",
        description: "The product has been successfully removed.",
        variant: "destructive"
    });
  };

  const handleFormSubmit = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & {id?: string}) => {
    if (editingProduct) {
      // Update
      const updatedProduct = { 
          ...editingProduct, 
          ...productData,
          image: productData.image || editingProduct.image,
          imageHint: productData.imageHint || editingProduct.imageHint,
          updatedAt: new Date().toISOString()
      };
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? updatedProduct : p))
      );
      toast({
          title: "Product Updated",
          description: `Product ${productData.name} has been updated.`,
      });
    } else {
      // Create
      const newProduct: Product = {
        id: `prod_${Date.now()}`,
        ...productData,
        image: productData.image || `https://picsum.photos/seed/${productData.articleNo}/600/400`,
        imageHint: productData.imageHint || "custom product",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setProducts([newProduct, ...products]);
      toast({
        title: "Product Created",
        description: `Product ${productData.name} has been added.`,
    });
    }
    setIsDialogOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-headline">Product Management</h1>
            <p className="text-muted-foreground mt-1">Here you can create, edit, and delete products.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Product
        </Button>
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
                <TableHead className="hidden lg:table-cell">Price</TableHead>
                <TableHead className="hidden md:table-cell">Quantity</TableHead>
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
                                    This action cannot be undone. This will permanently delete the product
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
                {editingProduct ? "Edit Product" : "Create Product"}
            </DialogTitle>
            <DialogDescription>
                {editingProduct ? "Update the details of your product." : "Add a new product to your inventory."}
            </DialogDescription>
          </DialogHeader>
          <ProductForm
            productToEdit={editingProduct}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
