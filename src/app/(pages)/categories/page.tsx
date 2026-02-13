import { Card, CardContent, CardDescription } from '@/components/ui/card'
import { CategoryI } from '@/interfaces'

import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function Categories() {
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`)
  const { data: category }: { data: CategoryI[] } = await response.json()
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-4">
        {category.map((category) => <div key={category._id}>

          <Card className='gap-0.5 p-1 pb-4 text-card-foreground rounded-xl shadow-sm hover:shadow-2xl transition-shadow duration-300 cursor-pointer'>
            <Link href={'/categories/' + category._id}>
              <CardContent className=''>
                <Image src={category.image} className='w-full h-52 object-contain transition duration-300 hover:brightness-90' alt='' height={250} width={250} />
                <CardDescription className='text-center'> <span >{category.name}</span></CardDescription>
              </CardContent>
            </Link>


          </Card>

        </div>)}
      </div >

    </>
  )
}
