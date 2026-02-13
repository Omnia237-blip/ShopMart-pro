'use client'
import React, { useRef } from 'react'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { getUserToken } from '@/app/Helpers/getUserToken'

export default function CheckOut({ cartId }: { cartId: string }) {
    let detailsInput = useRef<HTMLInputElement | null>(null)
    let cityInput = useRef<HTMLInputElement | null>(null)
    let phoneInput = useRef<HTMLInputElement | null>(null)
    async function checkOutSession() {
        const shippingAddress = {
            details:detailsInput.current?.value,
            city:cityInput.current?.value,
            phone:phoneInput.current?.value
        }
        const token = await getUserToken()
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
            {
                method: 'POST',
                body: JSON.stringify({ shippingAddress }),
                headers: {
                    token:token!,
                    'content-type': 'application/json'
                }

            }
        )


        const data = await response.json()
        // console.log(data);
        if(data.status=='success'){
            window.location.href=data.session.url  

        }
    }
    return (
        <>


            <Dialog>
                <form>
                    <DialogTrigger asChild>
                        <Button className='w-full text-lg mt-4' variant="outline">Proceed To CheckOut</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-sm">
                        <DialogHeader>
                            <DialogTitle>Add Shipping Address</DialogTitle>
                            <DialogDescription>
                                Make sure your entered the correct address
                            </DialogDescription>
                        </DialogHeader>
                        <div className='grid gap-4'>
                            <div className='grid gap-3 '>
                                <Label >City</Label>
                                <Input ref={cityInput} id="city" />
                            </div>
                            <div className='grid gap-3'>
                                <Label >Phone</Label>
                                <Input ref={phoneInput} id='phone' />
                            </div>
                            <div className='grid gap-3'>
                                <Label >Details</Label>
                                <Input ref={detailsInput} id='details' />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose >
                                <Button type="submit" onClick={()=>checkOutSession()}>Visa</Button>
                                <Button type="submit">Cash</Button>
                        </DialogFooter>
                    </DialogContent>
                </form>
            </Dialog>
        </>
    )
}
