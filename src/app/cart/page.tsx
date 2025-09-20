"use client"

import clearCart from '@/CartAction/clearCart.action'
import DeleteCartItem from '@/CartAction/DeleteCartItem.aciton'
import GetCartUser from '@/CartAction/GetCartUser.Action'
import UpdateCartItem from '@/CartAction/updatecart.action'
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext'
import { cartProduct } from '@/types/cart.typs'
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner'

export default function Cart() {
  const [Products, setProducts] = useState([])
  const [isLoading, setisLoading] = useState(true)
  const [disabled, setdisabled] = useState(false)
  const [disabledu, setdisabledu] = useState(false)
  const [loadingUodate, setloadingUodate] = useState(false)
  const [cuurentId, setcuurentId] = useState("")
  const [total, settotal] = useState(0)
   const context = useContext(CartContext)
  if(!context) throw new Error("CartContext must be used within a CartContextProvider")

   const {numberOfCartItem,setnumberOfCartItem} =context

  const [cartId, setcartId] = useState("")
  
  

  async function getUsercart() {
    try{
      const res= await GetCartUser()
      
      if(res.status==="success"){
        setProducts(res.data.products)
        setisLoading(false)
        settotal(res.data.totalCartPrice)
        setcartId(res.cartId)
      }

    }catch(err){
      console.log(err)
      setisLoading(false)
    }
    
  }

  async function deleteItemFromCart(id:string , count:string){
    setdisabled(true)
    setdisabledu(true)
    const res = await DeleteCartItem(id)
    if(res.status === "success"){
      setProducts(res.data.products)
      toast.success("item removed from cart" ,{duration:2000,position:"top-center"})
      setdisabled(false)
      setdisabledu(false)
      setnumberOfCartItem(numberOfCartItem - Number(count))
      settotal(res.data.totalCartPrice)

    } 
    else {  
          toast.error(res.message ,{duration:2000,position:"top-center"});
      setdisabled(false);
      setdisabledu(false);
  }
  }
  
async function updateMyCart(id:string,count:string,sign:string) {
  setdisabledu(true)
  setdisabled(true)
  setloadingUodate(true)
  setcuurentId(id)
 try{
   const res = await UpdateCartItem(id,count)
   if(res.status==="success"){
        setProducts(res.data.products)
         toast.success("item is update qunity succfully👌🥷" ,{duration:2000,position:"top-center"})
         if(sign==="+"){
          setnumberOfCartItem(numberOfCartItem+1)
         }else if(sign==="-"){
          setnumberOfCartItem(numberOfCartItem-1)

         }
      setdisabledu(false)
      setdisabled(false)
      setloadingUodate(false)
      settotal(res.data.totalCartPrice)


        
      }
 }
 catch(err){
      console.log(err)
       toast.error("can`t update this product now try agine later please" ,{duration:2000,position:"top-center"});
      setdisabledu(false);
      setloadingUodate(false)
      setdisabled(false)

      
    }
  
}

async function clearAll() {
  const res = await clearCart()
 
  if(res.message==="success"){
    setProducts([])
    setnumberOfCartItem(0)
    toast.success("All item removed from cart" ,{duration:2000,position:"top-center"})
    settotal(0)

  }
  else{
    toast.error("can`t remove now try agine later" ,{duration:2000,position:"top-center"});
  }
  
}

  useEffect(()=>{
    getUsercart()
  },[])

  if(isLoading){
    return <>
    <div className='flex justify-center text-3xl my-20 py-20'>
      <div role="status">
  <svg aria-hidden="true" className="inline w-20 h-20 text-gray-700 animate-spin dark:text-gray-600 fill-blue-400" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
  </svg>
  <span className="sr-only">Loading...</span>
</div>

    </div>
    </>
    
   }

  return (
  <>
  {Products.length>0?
  
  <div className='w-2/3 mx-auto mt-5'>

    <h1 className='text-green-900 font-bold  mt-6 text-center underline underline-offset-8 text-3xl'>My Cart</h1>
    <div className='flex justify-between items-center'>
       <p className='text-2xl text-blue-600 font-bold'><i className="fa-regular fa-money-bill-1 fa-shake"></i>total price : {total}</p>
      <button onClick={()=>clearAll()} className=' font-bold text-slate-800 cursor-pointer my-6 bg-red-600 rounded-lg p-4  '><i className="fa-solid fa-trash-can"></i>Remove All Item</button>
    </div>

<div className="relative overflow-x-auto shadow-md sm:rounded-lg">
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-16 py-3">
          <span className="">Image</span>
        </th>
        <th scope="col" className="px-6 py-3">
          Product
        </th>
        <th scope="col" className="px-6 py-3">
          Qty
        </th>
        <th scope="col" className="px-6 py-3">
          Price
        </th>
        <th scope="col" className="px-6 py-3">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
     {Products.map((products:cartProduct)=>
       <tr key={products.product.id}  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
        <td className="p-4">
          <Image src={products.product.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch" width={500} height={500} />
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
      {products.product.title}
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center">
            <button  disabled={disabledu} onClick={()=>updateMyCart(products.product.id,`${products.count-1}`,"-")} className=" disabled:rounded-3xl disabled:bg-slate-900 disabled:text-white inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
              </svg>
            </button>
            <div>
              {products.product.id === cuurentId?
              loadingUodate?(<i className="fa-solid fa-snowflake fa-spin"></i>):(<span>{products.count}</span>)
              :(<span>{products.count}</span>)} 
               
               


            </div>
            <button disabled={disabledu} onClick={()=>updateMyCart(products.product.id,`${products.count+1}`,"+")} className=" disabled:rounded-3xl disabled:bg-slate-900 disabled:text-white inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
              </svg>
            </button>
          </div>
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          {products.price} EGP
        </td>
        <td className="px-6 py-4">
       <button disabled={disabled} onClick={()=>deleteItemFromCart(products.product.id ,`${products.count}`)} className=' font-bold text-slate-800 cursor-pointer disabled:rounded-3xl disabled:bg-slate-900 disabled:text-white mt-8 bg-red-600 rounded-lg p-2  '><i className="fa-solid fa-trash"></i>Remove</button>
        </td>
      </tr>)}
     
    </tbody>
  </table>
  
</div>
<div className='mt-5'>

<Link href={`/cash/${cartId}`}>
<Button className='w-full p-7 mb-5'><i className="fa-solid fa-sack-dollar fa-bounce"></i>cash order</Button>
</Link>
<Link href={`/checkout/${cartId}`}>
<Button className='w-full p-7 mb-5'><i className="fa-solid fa-wallet fa-beat"></i>online pay order</Button>
</Link>
</div>

</div>: <h1 className='text-4xl text-center font-bold text-slate-800 my-15  ' >cart is Empity check your fav product now <i className="fa-solid fa-cart-shopping"></i></h1> }



  
  </>


  
  )
}


