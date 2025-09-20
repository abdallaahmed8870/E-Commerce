import React from 'react'
import Categoryswiper from '../Categoryswiper/Categoryswiper';
import AllCategory from '@/api/AllCategory';

export default async function CategorySlider() {
    const data = await AllCategory()
    
     
  return (
    <>
    
    <Categoryswiper data={data}/>
    
    
    </>


)
}
