 'use client'
 import React from 'react'
 import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import ProductDetails from '@/app/(pages)/products/[productId]/page'
import Image from 'next/image'

export default function ProductSlider( {images , altConttent } : {images : string[] , altConttent:string} ) {
    return (
        <>
         <Carousel opts={{
                loop: true
            }}
                plugins={[
                    Autoplay({
                        delay: 1800,
                    }),
                ]}
            >
                <CarouselContent>
                    {images.map((img, index) => <CarouselItem key={index}> <Image src={img} alt={altConttent} width={340} height={340} /> </CarouselItem>)}
                </CarouselContent>
            </Carousel>
           
        </>
    )
}
