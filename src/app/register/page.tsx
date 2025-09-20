"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button';
import { Registerschema, Registerschematype } from '@/schema/Register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'





export default function Register() {
  const router =useRouter()
  const form =useForm<Registerschematype>({
  defaultValues:{
    
    name: "",
    email:"",
    password:"",
    rePassword:"",
    phone:""

  }
,resolver: zodResolver(Registerschema)
})
async function handleRegister(values :Registerschematype){

try{

  const res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values);
  if(res.data.message==="success"){
    toast.success("your register succesfuly👌👌",{position:"top-center",duration:5000})
    router.push("/login")
  }
}

  catch(err){
    toast.error("something went wrong",{position:"top-center",duration:5000})

  }
  
}



  return (
   <>
   <div className='w-1/2 mx-auto my-12'>
   <h1 className='text-3xl text-emerald-700 my-4 text-center font-bold'>Register Now</h1>
<Form {...form}>
  <form onSubmit={form.handleSubmit(handleRegister)} >
  <FormField
    control={form.control}
    name="name"
    render={({field}) => (
      <FormItem>
        <FormLabel >name:</FormLabel>
        <FormControl>
          <Input {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel >email:</FormLabel>
        <FormControl>
          <Input type='email' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="password"
    render={({field}) => (
      <FormItem>
        <FormLabel >password:</FormLabel>
        <FormControl>
          <Input type='password' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="rePassword"
    render={({field}) => (
      <FormItem>
        <FormLabel >rePassword:</FormLabel>
        <FormControl>
          <Input type='password' {...field}/>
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
          <Input  {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <Button className=' my-4 py-4 w-full cursor-pointer'>Register now</Button>
  </form>
</Form>
   </div>
   
   
   </>
  )
}
