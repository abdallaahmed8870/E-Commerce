import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link';
import Image from 'next/image';
import { productType } from '@/types/product.typs';
import AddBtnCart from '@/addBtn/AddBtnCart';
import AddBtnWishList from '@/addBtn/AddBtnWishList';

export default function SingleProduct({producet}:{producet:productType}) {
  return (
<>
  <div className='w-full md:w-1/2 lg:w-1/4  xl:w-1/5 transform-border transition-all delay-75 hover:border-2 hover:border-gray-600 hover:shadow-2xl hover:shadow-black rounded-2xl  ' >
          <div className='p-4' key={producet.id}>
            <Card className='font-bold gap-2 p-2'>
        <Link href={`/products/${producet.id}`} >
           <CardHeader>
             <CardTitle><Image  width={500} height={500}  src={producet.imageCover} alt="" /></CardTitle>
              <CardDescription className='text-green-700'>{producet.category.name}</CardDescription>
                   </CardHeader>
                 <CardContent className=' line-clamp-2'>
                    <p> {producet.title}</p>
                   </CardContent>
                   <CardFooter>
                     <div className='flex !justify-between items-center w-full'>
                      <span>{producet.price}EGP</span>
                      <span>{producet.ratingsAverage}<i className="fa-solid fa-star text-yellow-400"></i></span>
                     </div>
                    </CardFooter>
                 </Link>
                     <div className=' flex justify-between '>
                        <div><AddBtnCart id={producet.id}/></div>
                        <div ><AddBtnWishList id={producet.id}/></div>
                        
                    </div>
                         </Card>
          </div>
        </div>



</>



    )
}
