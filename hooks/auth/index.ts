"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { client } from "@/lib/auth/client";
import {
  LoginInput,
  RegisterInput,
  ForgotPasswordInput,
  ResetPasswordInput,
  AuthErrorContext,
} from "@/lib/types/auth";

export function useAuth() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const login = async (values: LoginInput) => {
    await client.signIn.email(
      {
        email: values.email,
        password: values.password,
        callbackURL: "/",
      },
      {
        onRequest: () => setIsPending(true),
        onSuccess: () => {
          setIsPending(false);
          toast.success("Login successful");
          router.push("/");
        },
        onError: (ctx: AuthErrorContext) => {
          setIsPending(false);
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const register = async (values: RegisterInput) => {
    await client.signUp.email(
      {
        email: values.email,
        password: values.password,
        name: values.name,
        callbackURL: "/",
      },
      {
        onRequest: () => setIsPending(true),
        onSuccess: () => {
          setIsPending(false);
          toast.success("Check your email for verification link");
          router.push(
            `/verify-email?email=${encodeURIComponent(values.email)}`,
          );
        },
        onError: (ctx: AuthErrorContext) => {
          setIsPending(false);
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const forgotPassword = async (values: ForgotPasswordInput) => {
    await (
      client as unknown as {
        forgetPassword: (
          data: { email: string; redirectTo: string },
          options?: unknown,
        ) => Promise<void>;
      }
    ).forgetPassword(
      {
        email: values.email,
        redirectTo: "/reset-password",
      },
      {
        onRequest: () => setIsPending(true),
        onSuccess: () => {
          setIsPending(false);
          toast.success("Reset link sent to your email");
        },
        onError: (ctx: AuthErrorContext) => {
          setIsPending(false);
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const resetPassword = async (values: ResetPasswordInput, token: string) => {
    await (
      client as unknown as {
        resetPassword: (
          data: { newPassword: string; token: string },
          options?: unknown,
        ) => Promise<void>;
      }
    ).resetPassword(
      {
        newPassword: values.password,
        token,
      },
      {
        onRequest: () => setIsPending(true),
        onSuccess: () => {
          setIsPending(false);
          toast.success("Password reset successfully");
          router.push("/login");
        },
        onError: (ctx: AuthErrorContext) => {
          setIsPending(false);
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const verifyEmail = async (code: string, email: string) => {
    await (
      client as unknown as {
        emailVerification: {
          verify: (
            data: { query: { token: string; email: string } },
            options?: unknown,
          ) => Promise<void>;
        };
      }
    ).emailVerification.verify(
      {
        query: {
          token: code,
          email,
        },
      },
      {
        onRequest: () => setIsPending(true),
        onSuccess: () => {
          setIsPending(false);
          toast.success("Email verified successfully");
          router.push("/dashboard");
        },
        onError: (ctx: AuthErrorContext) => {
          setIsPending(false);
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const logout = async () => {
    await client.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  return {
    login,
    register,
    forgotPassword,
    resetPassword,
    verifyEmail,
    logout,
    isPending,
  };
}
