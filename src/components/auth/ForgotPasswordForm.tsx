"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";


const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
});

export default function ForgotPasswordForm() {
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setLoading(true);
        // In a real app, you would make an API call to send a password reset email.
        // For this mock, we'll just simulate a delay.
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log("Password reset attempt for:", values.email);

        setLoading(false);
        toast({
            title: "Password Reset Email Sent (Simulated)",
            description: `If an account exists for ${values.email}, a password reset link has been sent.`,
        });
        router.push("/login");
    };

    return (
        <Card className="shadow-2xl">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Forgot Your Password?</CardTitle>
                <CardDescription>
                Enter your email address and we&apos;ll send you a link to reset it.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="you@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Send Reset Link
                        </Button>
                    </form>
                </Form>
                <p className="mt-4 text-center text-sm text-muted-foreground">
                    Remembered your password?{" "}
                    <Link href="/login" className="underline text-primary hover:text-accent">
                        Log in
                    </Link>
                </p>
            </CardContent>
        </Card>
    );
}
