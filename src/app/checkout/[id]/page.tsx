"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from "sonner"
import {  useParams } from 'next/navigation'
import { checkoutschema ,checkoutschematype } from '@/schema/checkout.schema'
import onlineOrder from '@/payAction/online.action';




export default function Checkout({params}:{params:Promise<{id:string}>}) {
const {id} :{id:string} = useParams()


 
const form =useForm<checkoutschematype>({
  defaultValues:{
    details:"",
    phone:"",
    city:"",
  }
 ,resolver: zodResolver(checkoutschema)
})
async function handlecheckout(values:checkoutschematype ){

  const res = await onlineOrder(id, "http://localhost:3000/", values)
console.log(res)
if(res.status==="success"){
  window.location.href=res.session.url
}else{
  toast.error(res.message)
}
  
}



  return (
   <>
   <div className='w-1/2 mx-auto my-12'>
   <h1 className='text-3xl text-emerald-700 my-4 text-center font-bold'>please enter details</h1>
<Form {...form}>
  <form onSubmit={form.handleSubmit(handlecheckout)} >
  <FormField
    control={form.control}
    name="details"
    render={({field}) => (
      <FormItem>
        <FormLabel >details:</FormLabel>
        <FormControl>
          <Input type='text' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="phone"
    render={({field}) => (
      <FormItem>
        <FormLabel >phone:</FormLabel>
        <FormControl>
          <Input type='tel' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="city"
    render={({field}) => (
      <FormItem>
        <FormLabel >city:</FormLabel>
        <FormControl>
          <Input type='text' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <Button className=' my-4 py-4 w-full cursor-pointer'>pay now</Button>

  </form>
</Form>
   </div>
   
   
   </>
  )
}

