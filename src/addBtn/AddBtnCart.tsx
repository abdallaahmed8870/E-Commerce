"use client"
import addToCart from '@/CartAction/AddToCart.action'
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext'
import React, { useContext } from 'react'
import { toast } from 'sonner'

export default function AddBtnCart({id}: {id:string} ) {
  const context = useContext(CartContext)
  if(!context) throw new Error("CartContext must be used within a CartContextProvider")

   const {numberOfCartItem,setnumberOfCartItem} =context

   async function CheckAddProduect(id:string){
     const res =await addToCart(id)
     console.log(res)
     if(res.status==="success"){

        toast.success("product added to cart successfully 👌👌",{duration:3000 ,position:"top-center"});
         setnumberOfCartItem(numberOfCartItem + 1);
     }
     
     else{
     toast.error(res.message,{duration:3000 ,position:"top-center"});
     }
    }


  return (
    <>
    <Button onClick={()=>CheckAddProduect(id)} className=' cursor-pointer '>add to cart</Button>

    
    </>
  )
}
