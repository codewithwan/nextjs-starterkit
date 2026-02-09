import { Suspense } from "react";
import { ResetPasswordFormContent } from "@/components/auth/reset-password-form";

function ResetPasswordPage() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 px-4">
            <ResetPasswordFormContent />
        </div>
    );
}

export default function ResetPasswordPageWrapper() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">Loading...</div>}>
            <ResetPasswordPage />
        </Suspense>
    );
}
