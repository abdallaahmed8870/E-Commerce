import React from 'react'
import getProducet from '@/api/product.api'
import SingleProduct from '../singleproduct/SingleProduct'
import { productType } from '@/types/product.typs'

export default async function Products() {

const data =await getProducet()


  



  return (
    <>
    <div className='w-[80%] mx-auto'>
    <div className='flex flex-wrap  '>
      {data.map((currentProducts:productType) => (
      <SingleProduct key={currentProducts._id} producet={currentProducts} />
      ))}
      
      </div>    
    </div>
    
    </>
 
  )
}
