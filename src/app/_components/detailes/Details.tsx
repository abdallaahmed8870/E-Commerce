import AddBtnCart from '@/addBtn/AddBtnCart'
import AddBtnWishList from '@/addBtn/AddBtnWishList'
import { CardFooter } from '@/components/ui/card'
import { productType } from '@/types/product.typs'
import Image from 'next/image'
import React from 'react'


export default function Details({data}:{data:productType}) {
  return (
<>

<div className='w-full lg:w-[70%] flex p-4 mx-auto my-20 border border-gray-500 bg-slate-600 text-white rounded-lg shadow-sm'>
    <div className='w-1/4'>
    <div className='p-4'>
        <Image  width={500} height={500}  src={data.imageCover} className='w-full' alt="" />
    </div>
    </div>


    <div className='w-3/4'>
    <div className='p-4'>
        <h1 className='font-bold text-3xl my-4'>{data.title}</h1>
        <p>{data.description}</p>
        <p className='text-emerald-600 my-2'>{data.category.name}</p>
         <CardFooter>
                     <div className='flex !justify-between items-center w-full my-4'>
                      <span>{data.price}EGP</span>
                      <span>{data.ratingsAverage}<i className="fa-solid fa-star text-yellow-400"></i></span>
                     </div>
                    </CardFooter>
                    
                    <div className=' flex justify-between '>
                        <div><AddBtnCart id={data.id}/></div>
                        <div><AddBtnWishList id={data.id}/></div>
                        
                    </div>
                        </div>

    </div>
</div>

</>  )
}
