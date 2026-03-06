import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createServerClient } from "@supabase/ssr"

async function createSupabaseRouteClient() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error("Supabase env vars are not set")
  }

  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          cookieStore.set({ name, value, ...options })
        },
        remove(name: string, options: any) {
          cookieStore.set({ name, value: "", ...options, maxAge: 0 })
        },
      },
    },
  )
}

export async function GET() {
  const supabase = await createSupabaseRouteClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ progressPercent: 0, completedTopics: 0, totalTopics: 0 }, { status: 200 })
  }

  const { data, error } = await supabase
    .from("user_progress")
    .select("progress_percent, completed_topics, total_topics")
    .eq("user_id", user.id)
    .maybeSingle()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    progressPercent: data?.progress_percent ?? 0,
    completedTopics: data?.completed_topics ?? 0,
    totalTopics: data?.total_topics ?? 0,
  })
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  const { progressPercent, completedTopics, totalTopics } = body as {
    progressPercent?: number
    completedTopics?: number
    totalTopics?: number
  }

  const supabase = await createSupabaseRouteClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  const { error } = await supabase.from("user_progress").upsert(
    {
      user_id: user.id,
      progress_percent: progressPercent ?? 0,
      completed_topics: completedTopics ?? 0,
      total_topics: totalTopics ?? 0,
    },
    { onConflict: "user_id" },
  )

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}

