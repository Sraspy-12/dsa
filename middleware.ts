import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

const PROTECTED_PATHS = ["/visualize", "/learn", "/code", "/test"]

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  let res = NextResponse.next({
    request: {
      headers: req.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          res.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: any) {
          res.cookies.set({ name, value: "", ...options, maxAge: 0 })
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isProtected = PROTECTED_PATHS.some((path) => pathname.startsWith(path))
  const isAuthRoute = pathname.startsWith("/login") || pathname.startsWith("/signup")

  if (isProtected && !user) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = "/login"
    redirectUrl.searchParams.set("redirectTo", pathname)
    return NextResponse.redirect(redirectUrl)
  }

  if (isAuthRoute && user) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = "/visualize"
    redirectUrl.searchParams.delete("redirectTo")
    return NextResponse.redirect(redirectUrl)
  }

  return res
}

export const config = {
  matcher: ["/visualize/:path*", "/learn/:path*", "/code/:path*", "/test/:path*", "/login", "/signup"],
}

