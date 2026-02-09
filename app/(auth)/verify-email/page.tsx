import { Suspense } from "react";
import { VerifyEmailForm } from "@/components/auth/verify-email-form";

function VerifyEmailContent() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 px-4">
            <VerifyEmailForm />
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">Loading...</div>}>
            <VerifyEmailContent />
        </Suspense>
    );
}
