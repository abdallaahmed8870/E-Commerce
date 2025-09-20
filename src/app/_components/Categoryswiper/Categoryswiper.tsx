"use client"
import React from 'react'
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import Image from 'next/image';
import { CatgoryTypes } from '@/types/Catgory.typs';


export default function Categoryswiper({data} :{data:CatgoryTypes[]}) {
    
  return (
    <>
        <div className='w-[80%] mx-auto'>
            <h1 className='text-slate-500 font-semibold my-2'>Shop populer category</h1>
            <Swiper
      spaceBetween={0}
      slidesPerView={7}
      modules={[Autoplay]}
      autoplay={{delay:2000}}
     >
    {data.map((category:CatgoryTypes)=>(<SwiperSlide key={category._id}><Image alt='test' width={500} height={500} src={category.image} className='w-full object-cover h-[150px]'/>
    
    <p className='text-center font-bold'>{category.name}</p>
    </SwiperSlide>
))}
      
    </Swiper>
        </div>
    </>
  )
}
