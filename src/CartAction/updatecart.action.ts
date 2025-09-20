"use server"

import GetMyToken from "@/utitlies/GetMyToken"

export default async function UpdateCartItem(id:string,count:string){
    const token=await GetMyToken()
    if(!token){
        throw new Error("sign in first please")
    }
    const res =fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
        method:"PUT",
        headers:{
            token,
            "Content-Type":"application/json"
        },
        body: JSON.stringify({count})
    })

    const payload= (await res).json()
    return payload
}