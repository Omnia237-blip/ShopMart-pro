'use server'

// console.log("SESSION:", session)
// console.log("USER ID:", session?.user?._id)

import { getUserToken } from "@/app/Helpers/getUserToken"
import { decode } from "next-auth/jwt"
import { cookies } from "next/headers"

export async function getOrdersAction() {
    const token = await getUserToken()

    const cookieStore = await cookies()
    const sessionToken = cookieStore.get("next-auth.session-token")?.value

    if (!sessionToken) return null

    const decoded = await decode({
        token: sessionToken,
        secret: process.env.NEXTAUTH_SECRET!
    })

    const userId = decoded?.user.id
    // console.log('omniaaaaaaaaaaaaa'+ userId)

    const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
        {
            method: "GET",
            headers: {
                token: token!
            },
            cache: "no-store"
        }
    )

    // if (!response.ok) {
    //     throw new Error("Failed to fetch orders")
    // }

    return response.json()
}
