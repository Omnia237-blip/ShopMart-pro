import { getUserToken } from "@/app/Helpers/getUserToken"
import { CartResponse } from "@/interfaces"
import { NextResponse } from "next/server"

export async function GET() {
    const token = await getUserToken()
    console.log(token)
    const response = await fetch(`${process.env.API_URL}/cart`, {
        headers: {
            token: token!
        }
    })
    

    const data: CartResponse = await response.json()
    return NextResponse.json(data)
}



// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ODNlNmQxYzI5OTQyMjY0NDA4MzY3YyIsIm5hbWUiOiJPbW5pYSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzcwMzIwMzcxLCJleHAiOjE3NzgwOTYzNzF9.w_34MC-dHHqfOF_DbvY0k52eefVNfS3aL6pytWgx2f0


