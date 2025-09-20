"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod'

import { toast } from "sonner"
import { Loginschema, Loginschematype } from '@/schema/Login.schema'
import {signIn} from "next-auth/react"
import Link from 'next/link'





export default function Login() {
  
const form =useForm<Loginschematype>({
  defaultValues:{
    email:"",
    password:"",
  }
,resolver: zodResolver(Loginschema)
})
async function handleLogin(values :Loginschematype){



  const res = await signIn("credentials",
    {
      email : values.email ,
      password : values.password,

      redirect :false ,
      callbackUrl:"/",
    }
  );
  if(res?.ok){
    toast.success("your login is succesfuly👌👌",{position:"top-center",duration:5000})
    window.location.href ="/"
  }else{
    toast.error(res?.error,{position:"top-center",duration:5000})
  }
  
}



  return (
   <>
   <div className='w-1/2 mx-auto my-12'>
   <h1 className='text-3xl text-emerald-700 my-4 text-center font-bold'>login page</h1>
<Form {...form}>
  <form onSubmit={form.handleSubmit(handleLogin)} >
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
  <Button className=' my-4 py-4 w-full cursor-pointer'>login</Button>
  <Link href={"/forgetPassword"} className='text-blue-600 underline'>forget password ?</Link>

  </form>
</Form>
   </div>
   
   
   </>
  )
}

