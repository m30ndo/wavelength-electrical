import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/** Keeps the Supabase session fresh and sends signed-out visitors from /hub to the login page. */
export async function middleware(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  // HUB_PREVIEW is only for local screenshots with mocked data. Never set it in production.
  if (!url || !key || process.env.HUB_PREVIEW === "1") return res;

  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list: { name: string; value: string; options?: any }[]) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const {
    data: { user },
  } = await sb.auth.getUser();

  const path = req.nextUrl.pathname;
  if (path.startsWith("/hub") && !path.startsWith("/hub/login") && !user) {
    const to = req.nextUrl.clone();
    to.pathname = "/hub/login";
    return NextResponse.redirect(to);
  }
  return res;
}

export const config = { matcher: ["/hub/:path*"] };
