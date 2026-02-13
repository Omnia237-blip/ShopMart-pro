'use client'
import CheckOut from '@/app/_components/checkOut/CheckOut'
import { CartContext } from '@/app/_components/context/CartContext'
import Loading from '@/app/loading'
import { Button } from '@/components/ui/button'
import { CartResponse } from '@/interfaces'
import { log } from 'console'
import { Divide, Loader, Trash2 } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useContext, useState } from 'react'
import toast from 'react-hot-toast'
import CartSkeleton from './CartSkeleton'
import { getUserToken } from '@/app/Helpers/getUserToken'

// import CartSkeleton from './CartSkeleton'


export default function Cart() {
  let { cartData, isLoading, getCart, setCartData } = useContext(CartContext)
  const [removingId, setIRemovingId] = useState<null | string>(null)
  const [updatingId, setUpdatingId] = useState<null | string>(null)
  const [isclearing, setIsClearing] = useState<boolean>(false)
  if (typeof cartData?.data?.products?.[0]?.product === 'string' || cartData == null) { getCart() }
  async function removeCartItem(productId: string) {
    setIRemovingId(productId)
    const token = await getUserToken()
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
      method: 'DELETE',
      headers: {
        token: token!
      }
    })

    const data: CartResponse = await response.json()
    // console.log(data)
    if (data.status == 'success') {
      toast.success('product deleted successfully')
      setCartData(data)
    }
    setIRemovingId(null)
  }

  async function updateCartItem(productId: string, count: number) {
    const token = await getUserToken()
    // 

    setUpdatingId(productId)
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ count }),
      headers: {
        token: token!,
        'content-type': 'application/json'
      }
    })

    const data: CartResponse = await response.json()
    // console.log(data)
    if (data.status == 'success') {
      toast.success('product quantity updated successfully')
      setCartData(data)
    }
    setUpdatingId(null)
  }

  async function clearCart() {
    setIsClearing(true)
    const token = await getUserToken()
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: 'DELETE',
      headers: {
        token: token!
      }
    })

    const data: CartResponse = await response.json()
    // console.log(data)
    if (data.message == 'success') {
      setCartData(null)
    }
    setIsClearing(false)
  }




  return (
    <>
      {isLoading || typeof cartData?.data?.products?.[0]?.product === 'string' && getCart() ? <CartSkeleton /> : cartData?.numOfCartItems! > 0 ?
        <div className='container mx-auto py-6 px-4 '>
          <h1 className='text-3xl font-bold tracking-tight' >Shooping Cart</h1>
          <p className='text-muted-foreground mt-1'>{cartData?.numOfCartItems} items in your cart</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-start mt-6 ">
            {/* items details */}
            <div className="lg:col-span-2 space-y-4">
              {cartData?.data.products.map((item) => <div key={item._id} className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card">
                <img src={item.product.imageCover} alt={item.product.title} className='w-24 h-24 rounded-lg object-cover md:w-28 md:h-28 ' />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="">
                      <h3 className='font-semibold text-base md:text-lg line-clamp-2'>
                        {item.product.title}
                      </h3>
                      <p className='text-sm text-muted-foreground mt-1'>
                        {item.product.brand.name}
                        {item.product.category.name}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="font-semibold">
                        EGP {item.price}
                      </div>
                    </div>

                  </div>

                  <div className="mt-3 flex items-center justify-between" >
                    <div className="flex items-center gap-2">
                      <button aria-label='increase' onClick={() => updateCartItem(item.product._id, item.count - 1)} className='size-8 rounded-ld border hover:bg-accent'>
                        -
                      </button>
                      <span className='w-4 text-center font-medium'>
                        {updatingId == item.product._id ? <Loader className='animate-spin' /> : item.count}
                      </span>
                      <button aria-label='increase' onClick={() => updateCartItem(item.product._id, item.count + 1)} className='size-8 rounded-ld border hover:bg-accent'>
                        +
                      </button>

                    </div>
                    <button onClick={() => removeCartItem(item.product._id)} aria-label='remove' className='text-sm cursor-pointer flex text-destructive hover:underline items-center'>
                      {removingId == item.product._id && <Loader className='animate-spin' />}
                      Remove
                    </button>
                  </div>

                </div>
              </div>)}
            </div>
            {/* order summary */}
            <div className="lg:col-span-1 sticky top-18">
              <div className="rounded-xl border p-5 shadow-sm ">
                <h2 className='text-lg font-semibold'>Order Summary</h2>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between" >
                    <span className='text-sm text-muted-foreground'>
                      Subtotal : {cartData?.numOfCartItems}
                    </span>
                    <span className='font-semibold'>{cartData?.data.totalCartPrice} EGP</span>
                  </div>
                  <div className="flex items-center justify-between" >
                    <span className="text-sm text-muted-foreground">Shipping</span>
                    <span className='text-emerald-600 font-medium'>Free</span>
                  </div>
                </div>
                <div className="my-4 border-t" />
                <div className="flex items-center justify-between">
                  <span className='text-base font-semibold'>Total</span>
                  <span className='text-base font-bold'>{cartData?.data.totalCartPrice} EGP</span>
                </div>
                <CheckOut cartId={cartData?.cartId!} />
                <Link href={'/products'}>
                  <Button className='w-full text-lg mt-2'>Continue Shopping</Button>
                </Link>
              </div>
              <Button variant={'outline'} onClick={clearCart} className='mt-2 ms-auto text-destructive hover:text-destructive flex'>
                {isclearing ? <Loader className='animate-spin' /> : <Trash2 />}Clear Cart
              </Button>
            </div>
          </div>
        </div> :
        <div className="flex min-h-[75vh] items-center justify-center flex-col">
          <h2 className='text-3xl my-4'> Your Cart Is Empty  ...  😒</h2>
          <Link href={'/products'}>
            <Button className='p-5 mt-6 '>Add Products To Your Cart  🤩</Button>
          </Link>

        </div>

      }
    </>
  )
}
