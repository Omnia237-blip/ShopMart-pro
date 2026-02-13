'use client'
import { Button } from '@/components/ui/button'
import { CardFooter } from '@/components/ui/card'
import { HeartIcon, Loader, ShoppingCartIcon } from 'lucide-react'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { CartContext } from '../context/CartContext'
import { addToCartAction } from '@/app/(pages)/products/_action/addToCart.action'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { getUserToken } from '@/app/Helpers/getUserToken'





export default function AddToCart({ productId }: { productId: string }) {
    let { getCart, setCartData } = useContext(CartContext)
    const [isLoading, setIsLoading] = useState(false)
    const session = useSession()
    const router = useRouter()
    async function addProductToCart() {
        if (session.status == 'authenticated') {
            setIsLoading(true)
            const data = await addToCartAction(productId)
            data.status == 'success' && toast.success(" Product Added Successfully ")
            setCartData(data)
            // await getCart()
            setIsLoading(false)
        } else {
            router.push('/login')
        }
        console.log(getUserToken())
    }

    return (
        <>
            <CardFooter className='flex gap-2 mt-1'>
                <Button onClick={addProductToCart} className='grow cursor-pointer rounded-xl'> {isLoading ? <Loader className='animate-spin' /> : <ShoppingCartIcon />} Add To Cart</Button>
                <HeartIcon className='' />
            </CardFooter>
        </>
    )
}
