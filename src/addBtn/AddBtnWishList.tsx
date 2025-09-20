"use client"
import addToWishList from '@/wishListaction/wishList.action'
import React from 'react'
import { toast } from 'sonner'

export default function AddBtnWishList({id}: {id:string} ) {
   async function CheckAddProduect(id:string){
     const res =await addToWishList(id)
     console.log(res)
     if(res.status==="success"){
      

        toast.success("product added to WishList successfully 👌👌",{duration:3000 ,position:"top-center"});
     }
     
     
     else{
     toast.error("can't added product to WishList now 😵☠️",{duration:3000 ,position:"top-center"});
     }
    }


  return (
    <>
    
    <button onClick={()=>CheckAddProduect(id)} className=' cursor-pointer me-4 mt-4 focus:text-red-600'><i className="fa-solid fa-heart fa-xl"></i></button>

    
    </>
  )
}
