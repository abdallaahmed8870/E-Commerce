"use server"

import { checkoutschematype } from "@/schema/checkout.schema"
import GetMyToken from "@/utitlies/GetMyToken"

export default async function cash(carId:string,formvalue:checkoutschematype) {
    const token = await GetMyToken()
    if(!token) throw new Error("user not loged in")
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${carId}`, {
        method: "POST",
        headers: {
            token,
            "Content-Type": "application/json"
        },
 body: JSON.stringify({shippingAddress:formvalue})   

})

    const payload = await res.json()
    return payload
    
}