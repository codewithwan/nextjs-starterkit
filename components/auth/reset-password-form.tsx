"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/password-input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { resetPasswordSchema } from "@/lib/auth/schema";
import { ResetPasswordInput } from "@/lib/types/auth";
import { useAuth } from "@/hooks/auth";
import { Loader2 } from "lucide-react";

export function ResetPasswordFormContent() {
    const { resetPassword, isPending } = useAuth();
    const searchParams = useSearchParams();
    const token = searchParams.get("token") || "";

    const form = useForm<ResetPasswordInput>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit(values: ResetPasswordInput) {
        resetPassword(values, token);
    }

    return (
        <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-white">Set New Password</CardTitle>
                <CardDescription className="text-zinc-400">
                    Enter your new password below
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-white">New Password</FormLabel>
                                    <FormControl>
                                        <PasswordInput
                                            placeholder="Create a strong password"
                                            {...field}
                                            className="border-zinc-700 bg-zinc-800 text-white placeholder:text-zinc-500"
                                        />
                                    </FormControl>
                                    <FormMessage className="text-red-400" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="confirmPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-white">Confirm Password</FormLabel>
                                    <FormControl>
                                        <PasswordInput
                                            placeholder="Confirm your new password"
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
                            Reset Password
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
