import { Button } from "@/components/ui/button";
import Link from "next/link";
import { betterFetch } from "@better-fetch/fetch";
import { Session } from "@/lib/types/session";
import { headers } from "next/headers";
import { authConfig } from "@/lib/config/auth";

export default async function Home() {
  const { data: session } = await betterFetch<Session>(
    "/api/auth/get-session",
    {
      baseURL: authConfig.url,
      headers: await headers(),
    }
  );

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 px-4">
      <div className="max-w-2xl text-center">
        <div className="mb-8 inline-block rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-xs font-medium text-zinc-400 backdrop-blur-sm">
          Production Ready
        </div>

        <h1 className="mb-4 bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-6xl font-bold tracking-tight text-transparent">
          Next.js Starter Kit
        </h1>

        <p className="mb-10 text-lg text-zinc-400">
          Authentication, Dashboard & Database configured out of the box.
          <br />
          Start building your application today.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          {session ? (
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden bg-white text-black transition-all hover:bg-white/90 hover:scale-105"
            >
              <Link href="/dashboard">
                <span className="relative z-10">Open Dashboard</span>
              </Link>
            </Button>
          ) : (
            <>
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden bg-white text-black transition-all hover:bg-white/90 hover:scale-105"
              >
                <Link href="/login">
                  <span className="relative z-10">Sign In</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-zinc-800 bg-zinc-900/50 text-white transition-all hover:bg-zinc-800 hover:scale-105 hover:border-zinc-700"
              >
                <Link href="/register">
                  <span className="relative z-10">Create Account</span>
                </Link>
              </Button>
            </>
          )}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-zinc-800 pt-8">
          <div>
            <div className="mb-2 text-3xl font-bold text-white">Auth</div>
            <div className="text-sm text-zinc-500">Better Auth</div>
          </div>
          <div>
            <div className="mb-2 text-3xl font-bold text-white">DB</div>
            <div className="text-sm text-zinc-500">Drizzle ORM</div>
          </div>
          <div>
            <div className="mb-2 text-3xl font-bold text-white">UI</div>
            <div className="text-sm text-zinc-500">Shadcn/UI</div>
          </div>
        </div>
      </div>
    </div>
  );
}
