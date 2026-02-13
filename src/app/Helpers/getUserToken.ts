// 'use server'
// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";

// export async function getUserToken() {
//     const x = (await cookies()).get('next-auth.session-token')?.value;
//     // if(!x) return  null
//     const accessToken = await decode({ token: x, secret: process.env.NEXTAUTH_SECRET! })
//     return accessToken?.token

// }



'use server'
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getUserToken() {

    const cookieStore = await cookies();

    const tokenCookie =
        cookieStore.get('next-auth.session-token')?.value ||
        cookieStore.get('__Secure-next-auth.session-token')?.value;

    console.log("Cookie => ", tokenCookie)

    if (!tokenCookie) return null;

    const decoded = await decode({
        token: tokenCookie,
        secret: process.env.NEXTAUTH_SECRET!
    });

    return decoded?.token;

}


