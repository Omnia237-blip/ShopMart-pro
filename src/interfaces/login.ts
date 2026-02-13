export interface SuccuessLodingResponse {
    message: string,
    user: UserResponse,
    token: string
}
export interface FaildLodingResponse {
    message: string,
   statusMsg: string,
}
export interface UserResponse {
    name: string,
    email: string,
    role: string,
    id:string
}