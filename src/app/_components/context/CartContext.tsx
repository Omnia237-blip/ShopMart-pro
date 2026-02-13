'use client'
import { createContext, ReactNode, useEffect, useState } from "react";
import { CartResponse } from "@/interfaces";
import { getUserToken } from "@/app/Helpers/getUserToken";
import { useSession } from "next-auth/react"
// const { status } = useSession()



export const CartContext = createContext<{
    cartData: CartResponse | null,
    setCartData: (value: CartResponse | null) => void,
    isLoading: boolean,
    setIsLoading: (value: boolean) => void,
    getCart: () => void
}>({
    cartData: null,
    setCartData: () => { },
    isLoading: false,
    setIsLoading: () => { },
    getCart: () => { }
})
export default function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartData, setCartData] = useState<CartResponse | null>(null)
    const { data: session, status } = useSession()

    const [isLoading, setIsLoading] = useState(false)
    // async function getCart() {
    //     const token = await getUserToken()
    //     if (!token) {
    //         console.log("No token found")
    //         return
    //     } else {
    //         // console.log(token)
    //     }
    //     setIsLoading(true)
    //     const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    //         headers: {
    //             token: token!
    //         }
    //     })

    //     const data: CartResponse = await response.json()
    //     setCartData(data)
    //     setIsLoading(false)

    // }

    async function getCart() {
        if (!session?.token) return

        setIsLoading(true)

        const response = await fetch(
            `https://ecommerce.routemisr.com/api/v1/cart`,
            {
                headers: {
                    token: session.token
                }
            }
        )

        const data: CartResponse = await response.json()
        setCartData(data)
        setIsLoading(false)
    }


    useEffect(() => {
        if (status === "authenticated") {
            getCart()
        }
    }, [status])

    return <CartContext.Provider value={{ cartData, setCartData, isLoading, setIsLoading, getCart }}>
        {children}
    </CartContext.Provider>


}