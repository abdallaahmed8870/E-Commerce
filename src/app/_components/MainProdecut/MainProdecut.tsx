import getProducet from '@/api/product.api'
import SingleProduct from '@/app/singleproduct/SingleProduct'
import { productType } from '@/types/product.typs'
import React from 'react'

export default async function MainProdecut() {
    const data =await getProducet()
  return (
    <>
     <div className='w-[80%] mx-auto'>
        <div className='flex flex-wrap  '>
          {data.map((currentProducts:productType) => (
          <SingleProduct key={currentProducts.id} producet={currentProducts} />
          ))}
          
          </div>    
        </div>
        
    
    
    </>
  )
}
