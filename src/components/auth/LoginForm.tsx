"use client";

import { useAuth } from "@/hooks/useAuth";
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
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  emailOrCode: z.string().min(1, { message: "Please enter your email or admin code." }),
  otp: z.string().optional(),
});

export default function LoginForm() {
  const { sendOtp, loginWithOtp, loading } = useAuth();
  const searchParams = useSearchParams();
  const [otpSent, setOtpSent] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailOrCode: "",
      otp: "",
    },
  });

  useEffect(() => {
    const email = searchParams.get("email");
    if(email) {
      form.setValue("emailOrCode", email);
    }
  }, [searchParams, form])

  const handleSendOtp = async () => {
    const emailOrCode = form.getValues("emailOrCode");
    if (!emailOrCode) {
        form.setError("emailOrCode", { type: "manual", message: "Please enter your email or admin code." });
        return;
    }
    const success = await sendOtp(emailOrCode);
    if (success) {
      setOtpSent(true);
      toast({
        title: "OTP Sent (Simulated)",
        description: "Check the top of your screen for the OTP.",
      });
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!values.otp) {
        form.setError("otp", { type: "manual", message: "Please enter the OTP." });
        return;
    }
    await loginWithOtp(values.emailOrCode, values.otp);
  };

  return (
    <Card className="shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
        <CardDescription>
          {otpSent ? "Enter the OTP we sent you to log in." : "Enter your email or admin code to get an OTP."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="emailOrCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email or Admin Code</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com or admin code" {...field} disabled={otpSent || loading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {otpSent && (
              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>One-Time Password (OTP)</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="123456" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            
            {!otpSent ? (
                <Button type="button" className="w-full" disabled={loading} onClick={handleSendOtp}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Get OTP
                </Button>
            ) : (
                <Button type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Log In with OTP
                </Button>
            )}
          </form>
        </Form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
            {otpSent ? (
                 <button onClick={() => setOtpSent(false)} className="underline text-primary hover:text-accent">
                    Use a different email?
                </button>
            ) : (
                <>
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="underline text-primary hover:text-accent">
                    Sign up
                </Link>
                </>
            )}
        </p>
      </CardContent>
    </Card>
  );
}
