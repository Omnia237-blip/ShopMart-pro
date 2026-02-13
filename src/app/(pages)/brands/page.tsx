import React from 'react'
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
import { ChartColumnStacked, HeartIcon, ShoppingCartIcon } from 'lucide-react';
import Link from 'next/link';
import AddToCart from '@/app/_components/addToCart/AddToCart';
import { BrandI } from './../../../interfaces/brand';


export default async function Brands() {
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`)
  const { data: brands }: { data: BrandI[] } = await response.json()

  // const json = await response.json()
  // const products: ProductI[] = json.data || []


  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {brands.map((brand) => <div key={brand._id}>

          <Card className='gap-0.5 p-1 pb-4 text-card-foreground rounded-xl shadow-sm hover:shadow-2xl transition-shadow duration-300 cursor-pointer'>
            <Link href={'/brands/' + brand._id}>
              <CardContent className=''>
                <Image src={brand.image} className='w-full' alt='' height={250} width={250} />
                <CardDescription className='text-center'> <span >{brand.name}</span></CardDescription>
              </CardContent>
            </Link>


          </Card>

        </div>)}
      </div >

    </>
  )

}
