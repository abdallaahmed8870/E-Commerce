import Details from '@/app/_components/detailes/Details';
import SingleProduct from '@/app/singleproduct/SingleProduct';
import { getRelatedProduct } from '@/realtedpro/realetedproduct';
import { productType } from '@/types/product.typs';
import React from 'react'

export default async function ProudectDetails({params}:{params:Promise<{id:string}>}) {
    const {id}=  await params
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    const {data} = await res.json()
    console.log(data)
    ;
    if(!data) return <h1>can`t get product</h1>
  
    const related = await getRelatedProduct(data.category._id)

    
    
  return (
<>
<Details data={data}/>
  <div className='w-[80%] mx-auto'>
     <div className='flex flex-wrap  '>
       {related.data.map((currentProducts:productType) => (
       <SingleProduct key={currentProducts.id} producet={currentProducts} />
       ))}
       
       </div>    
     </div>



</>  )
}
