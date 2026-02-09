"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Mail, CheckCircle2, XCircle, LogOut } from "lucide-react";
import { client } from "@/lib/auth/client";

export function VerifyEmailForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    const [isResending, setIsResending] = useState(false);
    const [canResend, setCanResend] = useState(false);
    const [countdown, setCountdown] = useState(60);
    const [verifyStatus, setVerifyStatus] = useState<"idle" | "verifying" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useEffect(() => {
        if (token) {
            setVerifyStatus("verifying");
            verifyEmailWithToken(token);
        }
    }, [token]);

    const verifyEmailWithToken = async (verificationToken: string) => {
        const cleanToken = verificationToken.trim().replace(/\\+$/, '');

        try {
            const response = await fetch(
                `/api/auth/verify-email?token=${encodeURIComponent(cleanToken)}`,
                {
                    method: "GET",
                    credentials: "include",
                }
            );

            const data = await response.json();

            if (response.ok && data.status) {
                setVerifyStatus("success");
                toast.success("Email verified successfully!");
                setTimeout(() => {
                    router.push("/dashboard");
                }, 2000);
            } else {
                setVerifyStatus("error");
                setErrorMessage(data.message || "Verification failed. The link may be expired or invalid.");
            }
        } catch {
            setVerifyStatus("error");
            setErrorMessage("An error occurred during verification");
        }
    };

    useEffect(() => {
        const resendKey = `resend_${email}`;
        const lastSent = localStorage.getItem(resendKey);

        if (lastSent) {
            const elapsed = Math.floor((Date.now() - parseInt(lastSent)) / 1000);
            if (elapsed < 60) {
                setCountdown(60 - elapsed);
                setCanResend(false);
            } else {
                setCanResend(true);
            }
        } else {
            setCanResend(true);
        }
    }, [email]);

    useEffect(() => {
        if (countdown > 0 && !canResend) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else if (countdown === 0) {
            setCanResend(true);
        }
    }, [countdown, canResend]);

    const handleResend = async () => {
        if (!email) {
            toast.error("Email not found");
            return;
        }

        setIsResending(true);
        try {
            const response = await fetch("/api/auth/send-verification-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                toast.success("Verification email sent! Check your inbox.");
                const resendKey = `resend_${email}`;
                localStorage.setItem(resendKey, Date.now().toString());
                setCanResend(false);
                setCountdown(60);
            } else {
                toast.error("Failed to send email");
            }
        } catch {
            toast.error("An error occurred");
        } finally {
            setIsResending(false);
        }
    };

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            await client.signOut({
                fetchOptions: {
                    onSuccess: () => {
                        router.push("/login");
                    },
                },
            });
        } catch {
            toast.error("Logout failed");
            setIsLoggingOut(false);
        }
    };

    if (verifyStatus === "verifying") {
        return (
            <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
                <CardHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                        <Loader2 className="h-8 w-8 animate-spin text-white" />
                    </div>
                    <CardTitle className="text-center text-2xl font-bold text-white">Verifying Email...</CardTitle>
                    <CardDescription className="text-center text-zinc-400">
                        Please wait while we verify your email address
                    </CardDescription>
                </CardHeader>
            </Card>
        );
    }

    if (verifyStatus === "success") {
        return (
            <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
                <CardHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                    </div>
                    <CardTitle className="text-center text-2xl font-bold text-white">Email Verified!</CardTitle>
                    <CardDescription className="text-center text-zinc-400">
                        Your email has been successfully verified
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-sm text-zinc-500">
                        Redirecting to dashboard...
                    </p>
                </CardContent>
            </Card>
        );
    }

    if (verifyStatus === "error") {
        return (
            <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
                <CardHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                        <XCircle className="h-8 w-8 text-red-500" />
                    </div>
                    <CardTitle className="text-center text-2xl font-bold text-white">Verification Failed</CardTitle>
                    <CardDescription className="text-center text-zinc-400">
                        {errorMessage}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        variant="outline"
                        className="w-full border-zinc-700 bg-zinc-800 text-white transition-all hover:bg-zinc-700 hover:scale-105"
                    >
                        {isLoggingOut ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Signing out...
                            </>
                        ) : (
                            <>
                                <LogOut className="mr-2 h-4 w-4" />
                                Sign Out
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                    <Mail className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-center text-2xl font-bold text-white">Check Your Email</CardTitle>
                <CardDescription className="text-center text-zinc-400">
                    We sent a verification link to your email address
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-center text-sm text-zinc-400">
                    Click the link in the email to verify your account. The link will expire in 1 hour.
                </p>

                <Button
                    onClick={handleResend}
                    disabled={!canResend || isResending}
                    variant="outline"
                    className="w-full border-zinc-700 bg-zinc-800 text-white transition-all hover:bg-zinc-700 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isResending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {canResend ? "Resend verification email" : `Resend in ${countdown}s`}
                </Button>
            </CardContent>
            <CardFooter className="flex justify-center border-t border-zinc-800 pt-4">
                <Button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    variant="ghost"
                    className="text-zinc-400 transition-colors hover:text-white"
                >
                    {isLoggingOut ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Signing out...
                        </>
                    ) : (
                        <>
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    );
}
