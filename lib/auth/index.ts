import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/lib/db";
import { EmailService } from "@/lib/services/email.service";
import { authConfig } from "@/lib/config/auth";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  },
  emailVerification: {
    enabled: true,
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
    sendVerificationEmail: async ({
      user,
      token,
    }: {
      user: { email: string };
      token: string;
    }) => {
      await EmailService.sendVerificationEmail(user.email, token);
    },
  },
  socialProviders: {
    github: {
      clientId: authConfig.providers.github.clientId || "",
      clientSecret: authConfig.providers.github.clientSecret || "",
    },
    google: {
      clientId: authConfig.providers.google.clientId || "",
      clientSecret: authConfig.providers.google.clientSecret || "",
    },
  },
});
