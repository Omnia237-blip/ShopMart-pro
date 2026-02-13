import React from 'react'
import { ProductI } from './../../../interfaces/product';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Categories from './../categories/page';
import MyStarIcon from '@/app/_components/myStarIcon/myStarIcon';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import Link from 'next/link';
import AddToCart from '@/app/_components/addToCart/AddToCart';
import ProductsSkeleton from './ProductsSkeleton';
// import Loading from '@/app/loading'



export default async function Products() {
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products`)
  const { data: products }: { data: ProductI[] } = await response.json()
  // if (!products) {
  //   return <ProductsSkeleton />
  // } 

  // const json = await response.json()
  // const products: ProductI[] = json.data || []


  return (
    <>

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product) => <div key={product.id}>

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

        </div>)}
      </div >


    </>
  )

}
