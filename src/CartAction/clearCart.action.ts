"use server"

import GetMyToken from "@/utitlies/GetMyToken";

export default async function clearCart() {
    const token = await GetMyToken()
    if(!token)throw new Error("login first please")
     const res = fetch("https://ecommerce.routemisr.com/api/v1/cart",{
    method:"DELETE",
    headers:{
        token,
    "Content-Type":"application/json"
    }


})   

const payload = (await res).json()
return payload
}