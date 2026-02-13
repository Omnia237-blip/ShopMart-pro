import NextAuth from "next-auth"
import { UserIcon } from 'lucide-react';
import { UserResponse } from "@/interfaces";

declare module "next-auth" {

    interface Session {
        user: UserResponse,
    }
    interface User {
        user: UserResponse,
        token: string
    }
}

import { JWT } from "next-auth/jwt"

declare module "next-auth/jwt" {
    interface JWT {
        user: UserResponse
        token: string
    }

    // interface JWT extends User{}
}

// import NextAuth from "next-auth"

declare module "next-auth" {
    interface Session {
        user: any
        token?: string
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        user?: any
        token?: string
    }
}
