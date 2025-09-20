"use client"
import Link from 'next/link'
import React, { useContext } from 'react'
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/context/CartContext'


export default function Navbar() {
   const context = useContext(CartContext)
    if(!context) throw new Error("CartContext must be used within a CartContextProvider")
  
     const {numberOfCartItem} =context

    const { data: session, } = useSession()

    function logOut(){
      signOut({callbackUrl:"/login"})

    }

  return (
    <>
    <nav className=' bg-slate-700'>
    <div className=' flex flex-col gap-4 justify-between items-center lg:flex-row w-full lg:w-[80%] mx-auto p-4 text-white'>
        <div className='left'>
            <ul className=' flex gap-2 lg:gap-6 items-center font-bold'>
                <li className=' text-2xl font-bold '><Link href="/"><i className="fa-solid fa-cart-shopping text-blue-400 font-bold "></i>double-<span className='text-blue-400 font-bold'>A</span></Link></li>
                <li><Link href="/">Home</Link></li>
                {session&&<li><Link href="/cart" className=' relative  ' >Cart {numberOfCartItem>=0&&<span className=' flex items-center justify-center absolute size-5 bg-slate-900 rounded-full top-[-15] end-[-12] '>{numberOfCartItem}</span>}</Link></li>}
                {session&&<li><Link href="/wishlist">wish list</Link></li>}
                <li><Link href="/products">Products</Link></li>
                <li><Link href="/categories">Categories</Link></li>
                <li><Link href="/brands">Brands</Link></li>
            </ul>
        </div>
        <div className='right'>
            
                <ul className='flex gap-6'>
                  {!session?
                  <>
                    <li><i className="fa-brands fa-instagram"></i></li>
                    <li><i className="fa-brands fa-facebook"></i></li>
                    <li><i className="fa-brands fa-tiktok"></i></li>
                    <li><i className="fa-brands fa-twitter"></i></li>
                    <li><i className="fa-brands fa-linkedin"></i></li>
                    <li><i className="fa-brands fa-youtube"></i></li>
                    <li><Link href="/register">register</Link></li>
                    <li><Link href="/login">login</Link></li>



                   </> : <><li><span onClick={logOut} className=' cursor-pointer' >signout</span></li>
                    {session&&<li>Hi {session?.user.name}</li>}
                    </>
                    }
                   


                   
                </ul>
            
            
        </div>
    </div>
      


    </nav>
    
    
    </>
  )
}
