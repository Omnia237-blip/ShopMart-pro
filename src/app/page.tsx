'use client'
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const session = useSession()


  return (

    <>
      <div className=" ">



        {/* Hero Section */}
        <section className="py-22">
          <div className="container mx-auto text-center w-[60%]">
            {session.status == 'authenticated' && <h2 className="text-center m-3 text-2xl font-medium pb-3"> Hi {session.data.user.name}</h2>}
            <h1 className="text-5xl font-bold mb-4">Welcome to ShopMart</h1>
            <p className="text-lg mb-6 text-gray-500">Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.</p>
            <div className="flex justify-center items-center gap-3">
              <Link href={'/products'}> <Button className="px-8 py-6 text-lg" >Shop Now</Button></Link>
              <Link href={'/categories'}><Button className="px-7 py-6 text-lg bg-white text-black border-black border-2 hover:text-black hover:bg-gray-100" >Browse Categories</Button></Link>
            </div>
          </div>
        </section>


      


      </div>

    </>
  )


  // return (
  //   <>
  //     {session.status == 'authenticated' && <h2 className="text-center m-3 text-3xl font-semibold"> Hi {session.data.user.name}</h2>}
  //   </>
  // );
}
