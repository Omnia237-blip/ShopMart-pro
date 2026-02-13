import { ProductI } from '@/interfaces'
import { Params } from 'next/dist/server/request/params'
import React from 'react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import Brands from '../../brands/page';
import MyStarIcon from '@/app/_components/myStarIcon/myStarIcon'
import { Button } from '@/components/ui/button'
import { HeartIcon, ShoppingCartIcon } from 'lucide-react'
import Autoplay from 'embla-carousel-autoplay'
import ProductSlider from '@/app/_components/productSlider/ProductSlider'
import AddToCart from '@/app/_components/addToCart/AddToCart'
import ProductDetailsSkeleton from './ProductDetailseSkeleton'

type Props = {
    params: {
        productId: string
    }
}


export default async function ProductDetails({ params }: Props) {
    let { productId } = await params
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}` , {cache: "no-store"})
    const { data: product }: { data: ProductI } = await response.json()
    //   if (!product) {
    //     return <ProductDetailsSkeleton />
    //   }

    return (

        <Card className='grid md:grid-cols-2 items-center space-y-4 w-3/4 mx-auto' >
            <div className='' >

                <ProductSlider images={product.images} altConttent={product.title} />


            </div>
            < div >
                <CardHeader>
                    <span className='text-xs text-gray-500' > {product.brand.name} </span>
                    < h2 className='font-bold' > {product?.title} </h2>
                    < p className='text-black my-2' > {product.description} </p>
                </CardHeader>
                < CardContent >
                    <span className='text-gray-500 text-xs' > {product.category.name} </span>
                    < div className='flex my-1 ' >
                        <div className='flex' >
                            <MyStarIcon />
                            < MyStarIcon />
                            <MyStarIcon />
                            < MyStarIcon />
                            <MyStarIcon />
                        </div>
                        < p className='text-gray-500 ms-2' > ({product.ratingsQuantity}) </p>
                    </div>
                    < div className='flex' >
                        <p><span className='text-lg font-semibold' > {product.price} EGP </span></p >
                    </div>
                </CardContent>
                < AddToCart productId={product._id} />
            </div>
        </Card>

    )
}

