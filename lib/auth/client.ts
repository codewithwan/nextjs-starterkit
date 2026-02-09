import { createAuthClient } from "better-auth/react";
import { authConfig } from "@/lib/config/auth";

export const client = createAuthClient({
  baseURL: authConfig.url,
});

export const { signIn, signUp, useSession } = client;
