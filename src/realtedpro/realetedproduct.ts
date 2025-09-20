"use server"

export async function getRelatedProduct(cartid:string){

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${cartid}`) 
    const payload = await res.json()
    return payload
    

}