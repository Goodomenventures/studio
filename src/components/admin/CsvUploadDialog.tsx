"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, UploadCloud } from "lucide-react";

interface CsvUploadDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onUpload: (file: File) => void;
}

export default function CsvUploadDialog({ isOpen, onClose, onUpload }: CsvUploadDialogProps) {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            setFile(event.target.files[0]);
        }
    };

    const handleUpload = () => {
        if (!file) {
            toast({
                title: "No file selected",
                description: "Please select a CSV file to upload.",
                variant: "destructive",
            });
            return;
        }

        setLoading(true);
        onUpload(file);
        // The parent component will set loading to false and close the dialog
        // after processing is complete. We'll reset the state here.
        setTimeout(() => {
            setLoading(false);
            setFile(null);
        }, 1000)
    };
    
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="font-headline text-2xl">Upload Product CSV</DialogTitle>
                    <DialogDescription>
                        Select a CSV file to bulk create or update products. The file must have an 'articleNo' column.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="flex items-center justify-center w-full">
                        <label
                            htmlFor="dropzone-file"
                            className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted"
                        >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground">
                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-muted-foreground">CSV (MAX. 800KB)</p>
                            </div>
                            <Input id="dropzone-file" type="file" className="hidden" accept=".csv" onChange={handleFileChange} />
                        </label>
                    </div>
                    {file && (
                        <p className="text-sm text-center text-muted-foreground">
                            Selected file: <span className="font-medium">{file.name}</span>
                        </p>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button onClick={handleUpload} disabled={loading || !file}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Upload and Process
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
