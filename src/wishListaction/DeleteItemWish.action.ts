"use server"

import GetMyToken from "@/utitlies/GetMyToken"

export default async function DeleteItemWish(id:string) {

    const token = await GetMyToken()

    if(!token) {

        throw new Error("login first");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {
        method: "DELETE",
        headers: {
            token,
            "Content-Type": "application/json",
        },
    });
    const payload = await res.json();
    return payload
    
}