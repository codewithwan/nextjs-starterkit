"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { forgotPasswordSchema } from "@/lib/auth/schema";
import { ForgotPasswordInput } from "@/lib/types/auth";
import { useAuth } from "@/hooks/auth";
import { Loader2 } from "lucide-react";
import Link from "next/link";

export function ForgotPasswordForm() {
    const { forgotPassword, isPending } = useAuth();

    const form = useForm<ForgotPasswordInput>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    function onSubmit(values: ForgotPasswordInput) {
        forgotPassword(values);
    }

    return (
        <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-white">Reset Password</CardTitle>
                <CardDescription className="text-zinc-400">
                    Enter your email to receive a password reset link
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-white">Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="name@example.com"
                                            type="email"
                                            {...field}
                                            className="border-zinc-700 bg-zinc-800 text-white placeholder:text-zinc-500"
                                        />
                                    </FormControl>
                                    <FormMessage className="text-red-400" />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            className="w-full bg-white text-black transition-all hover:bg-white/90 hover:scale-105"
                            disabled={isPending}
                        >
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Send Reset Link
                        </Button>
                    </form>
                </Form>
                <div className="mt-6 text-center text-sm text-zinc-400">
                    Remember your password?{" "}
                    <Link href="/login" className="font-medium text-white transition-colors hover:text-zinc-300">
                        Sign in
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
