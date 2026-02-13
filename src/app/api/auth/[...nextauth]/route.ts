import { authOptions } from "@/auth"
import { FaildLodingResponse, SuccuessLodingResponse } from "@/interfaces"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"




const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }