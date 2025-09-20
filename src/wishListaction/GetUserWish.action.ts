"use server"
import GetMyToken from "@/utitlies/GetMyToken"

export default async function GetUserWish() {

    const token = await GetMyToken()

    if(!token){
        throw new Error("please sign in first")
    }

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist",{
        method:"GET",

        headers:{

            token,
            "Content-Type":"application/json"
        },
    });
    const payload = await res.json()
    return payload
}