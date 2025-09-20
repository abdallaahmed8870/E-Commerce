/*eslint-disable*/

"use server"
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export default async function GetMyToken(){

  try{
      const decodedToken = (await cookies()).get("next-auth.session-token")?.value||
    (await cookies()).get("__secure-next-auth.session-token")?.value;

    if(!decodedToken){return null}
    
    const Token= await decode({token:decodedToken!,secret:process.env.NEXTAUTH_SECRET!})


   return Token?.token || null
  }catch(error){
    
     return null
  }

}