import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedPages = ['/cart', '/profile']
const authPages = ['/login', '/register']

export default async function proxy(req: NextRequest) {

    const token = await getToken({ req })
    const path = req.nextUrl.pathname

    // protected pages
    if (protectedPages.includes(path)) {
        if (!token) {
            return NextResponse.redirect(new URL('/login', req.url))
        }
    }

    // auth pages
    if (authPages.includes(path)) {
        if (token) {
            return NextResponse.redirect(new URL('/', req.url))
        }
    }

    return NextResponse.next()
}
