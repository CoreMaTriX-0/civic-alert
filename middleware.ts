import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function middleware(req: NextRequest) {
  const { supabase, response } = createClient(req)
  
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // If user is signed in and the current path starts with /auth except /auth/callback
  if (session && req.nextUrl.pathname.startsWith('/auth') && !req.nextUrl.pathname.startsWith('/auth/callback')) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  return response
}

export const config = {
  matcher: ['/auth/:path*']
}