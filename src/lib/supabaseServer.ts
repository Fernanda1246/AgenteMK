import { cookies } from "next/headers";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

/** Use em Server Components (só lê cookies) */
export async function createSupabaseServerReadOnly() {
  const cookieStore = await cookies(); // Next 15: Promise<ReadonlyRequestCookies>
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        // no-ops (não escrever cookies em RSC)
        set(_name: string, _value: string, _options?: CookieOptions) {},
        remove(_name: string, _options?: CookieOptions) {},
      },
    }
  );
}

/** Use DENTRO de Server Actions ou Route Handlers (pode escrever cookies) */
export async function createSupabaseServerAction() {
  const cookieStore = await cookies(); // Next 15: Promise<ReadonlyRequestCookies>
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options?: CookieOptions) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options?: CookieOptions) {
          cookieStore.set({ name, value: "", ...options });
        },
      },
    }
  );
}