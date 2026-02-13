'use client'
import React, { useContext } from 'react'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from 'next/link'
import { Loader, ShoppingCartIcon, UserIcon } from 'lucide-react'
import { CartContext } from '../context/CartContext'
import { signOut, useSession } from 'next-auth/react'

export default function Navbar() {
  const session = useSession()
  // console.log(session)
  const { cartData, isLoading } = useContext(CartContext)
  return (
    <>
      <nav className='bg-[#f5f5f5e6] border border-muted text-2xl font-semibold p-3 z-50 fixed w-full'>
        <div className='container mx-auto  '>
          <div className="flex items-center justify-between">
            <h1 ><Link href={'/'}><span className="px-3 py-0.5 rounded-lg text-white bg-black">S</span>ShopMart</Link></h1>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/products" >
                      Products
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/brands" >
                      Brands
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/categories" >
                      Categories
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <div className="flex items-center gap-3">
              {/* {session.status=='authenticated' && <h2> Hi {session.data.user.name}</h2>} */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <UserIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    {session.status == 'authenticated' ? <>
                      <Link href={'/profile'}>
                        <DropdownMenuItem>Your Orders</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem onClick={()=>signOut({
                        callbackUrl:'/login'
                      })}>Logout</DropdownMenuItem>
                    </> : <>
                      <Link href={'/login'}>
                        <DropdownMenuItem>Login</DropdownMenuItem>
                      </Link>
                      <Link href={'/register'}>
                        <DropdownMenuItem>Register</DropdownMenuItem>
                      </Link>
                    </>}




                  </DropdownMenuGroup>

                </DropdownMenuContent>
              </DropdownMenu>
              {
                session.status == 'authenticated' && <div className='relative'>
                  <Link href='/cart'>
                    <ShoppingCartIcon />
                  </Link>
                  <Badge className="absolute -top-3 -end-3 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums ">
                    {isLoading ? <Loader className='animate-spin' /> : cartData?.numOfCartItems}
                  </Badge>
                </div>
              }
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}






