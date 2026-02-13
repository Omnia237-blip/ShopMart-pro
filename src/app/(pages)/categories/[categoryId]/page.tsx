import { CategoryI, ProductI } from '@/interfaces'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import AddToCart from '@/app/_components/addToCart/AddToCart'
import MyStarIcon from '@/app/_components/myStarIcon/myStarIcon'

type Props = {
    params: { categoryId: string }
}

export default async function CategoryPage({ params }: Props) {
    const { categoryId } = await params

    const categoryRes = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`,
        { cache: "no-store" }
    )
    const { data: category }: { data: CategoryI } = await categoryRes.json()

    if (!category) {
        return <p className="text-center mt-20 text-gray-500">Category not found  Loadingg....</p>
    }

    const productsRes = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`,
        { cache: "no-store" }
    )
    const { data: products }: { data: ProductI[] } = await productsRes.json()

    return (
        <div className=" mx-auto my-10">
            {/* Brand Data */}
            <div className=' mb-10'>
                <h1 className="text-3xl font-bold">{category.name}</h1>
                <p className="font-medium mt-4 text-gray-500 ">Products from this category</p>
            </div>

            {/* Products Data */}

            {products.length === 0 ? (
                <p className="text-center text-gray-500 mt-4">No products found from this brand.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {products.map(product => (
                        <Card className='gap-0.5 p-1 pb-4'>
                            <Link href={'/products/' + product.id}>
                                <CardHeader className=''>
                                    <Image src={product.imageCover} className='w-full' alt='' height={250} width={250} />
                                    <CardDescription> <span className='text-xs'>{product.brand.name}</span></CardDescription>
                                    <CardTitle><h2 className='line-clamp-1 font-bold'> {product.title.split(' ', 2).join(' ')}</h2></CardTitle>
                                    <CardDescription><span className='text-gray-500 text-xs'>{product.category.name}</span></CardDescription>
                                </CardHeader>
                                <CardContent className=''>
                                    <div className='flex gap-1'>
                                        <MyStarIcon />
                                        <MyStarIcon />
                                        <MyStarIcon />
                                        <MyStarIcon />

                                        <p className='text-gray-500'>({product.ratingsAverage})</p>
                                    </div>
                                    <p className='p-1'><span className='text-lg font-semibold'>{product.price}</span> EGP</p>
                                </CardContent>
                            </Link>


                            <AddToCart productId={product._id} />
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}



