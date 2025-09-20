import { brandtype } from '@/types/brand.typs';
import Image from 'next/image';
import React from 'react'

export default async function Brands() {

 const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands",{method:"GET"})

 const {data} = await res.json()

 console.log(data)
 

  return (
    <>
    <div className='w-[80%]  mx-auto mt-15 flex justify-center items-center flex-wrap'>
    {data.map((data:brandtype)=>

    <div key={data._id} className="max-w-sm m-2 hover:border hover:border-slate-600 hover:shadow-xl hover:shadow-slate-800 transition delay-150 duration-300  bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
  <div>
    <Image className="rounded-t-lg" src={data.image} alt="test" width={500} height={500}/>
  </div>
  <div className="p-5">
    <div>
      <h3 className="mb-2 text-2xl text-center font-bold tracking-tight text-gray-900 dark:text-white">{data.name}</h3>
    </div>    
  </div>
</div>
  )}
 
  </div>
      
  






    
    </>
  )
}
