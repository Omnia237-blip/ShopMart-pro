import { getUserToken } from "@/app/Helpers/getUserToken";
import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers"

export async function addToCartAction(productId: string) {
    const token = await getUserToken()
    if (!token) {
        throw new Error("User not authenticated")
    }

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
        method: 'POST',
        cache: 'no-store',
        // body: JSON.stringify({ productId }),
        headers: {
            token: token!,
            'content-type': 'application/json'
        },
        body: JSON.stringify({ productId }),
    })

    if (!response.ok) {
        const errorText = await response.text()
        // console.error('API Error:', errorText)
        // throw new Error('Failed to add product to cart')
    }

    const data = await response.json()
    return data
}