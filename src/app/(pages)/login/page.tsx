"use client"

import React, { useState } from "react"
import { signIn } from "next-auth/react"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Http2ServerRequest } from "http2"
import { Loader } from "lucide-react"



const formSchema = z.object({
  email: z.email('invaled email').nonempty('email is required'),
  password: z.string().min(6).nonempty('Password is required')
})

type FormFields = z.infer<typeof formSchema>

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  let searchParams = useSearchParams()
  //  console.log(searchParams.get('error'))
  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })

  async function onSubmit(values: FormFields) {
    setIsLoading(true)
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      callbackUrl: '/products',
      redirect: true
    })

    setIsLoading(false)
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-[75vh]">

      <h2 className="text-3xl font-bold">Welcome Back !</h2>

      <Form  {...form} >

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6  w-full max-w-md  m-6 border rounded-2xl shadow p-6">
          {searchParams.get('error') && <h2 className="text-red-600 text-lg ">{searchParams.get('error')}</h2>}
          {/* EMAIL */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* PASSWORD */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Enter password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <Link href={'/'} className="w-full"> */}
          <Button type="submit" className="w-full" >
            {isLoading && <Loader className="animate-spin" />}
            Submit
          </Button>
          {/* </Link> */}

        </form>
      </Form>

      <div>
        If you don't have account, please <a className="text-blue-600 underline" href="/register">SignUp</a> Now
      </div>
    </div>
  )
}
