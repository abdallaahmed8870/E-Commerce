"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from "sonner"
import {  useRouter } from 'next/navigation'
import { ForgetPasswordSchema, ForgetPasswordSchemaType } from '@/schema/forgetpass.schema'





export default function Forgetpassword() {
  const router =useRouter()
const form =useForm<ForgetPasswordSchemaType>({
  defaultValues:{
    email:"",
  }
,resolver: zodResolver(ForgetPasswordSchema)
})
async function handleRegister(values :ForgetPasswordSchemaType){
  
  const res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",values);

  if(res.data.statusMsg==="success"){
    toast.success("check your email📧📧",{position:"top-center",duration:5000})
    router.push("/login")
  }else{
       toast.error("your email not found",{position:"top-center",duration:5000})

  }

  }
  




  return (
   <>
   <div className='w-1/2 mx-auto my-12'>
   <h1 className='text-3xl text-emerald-700 my-4 text-center font-bold'>enter code</h1>
<Form {...form}>
  <form onSubmit={form.handleSubmit(handleRegister)} >
  <FormField
    control={form.control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel >enter your email</FormLabel>
        <FormControl>
          <Input type='email' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  
  <Button className=' my-4 py-4 w-full cursor-pointer'>verify code</Button>
  </form>
</Form>
   </div>
   
   
   </>
  )
}

