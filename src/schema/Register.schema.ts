import * as z from "zod"

export const Registerschema = z.object({
name: z.string().nonempty("this field camt be empity").min(3,"min length is 3 chars").max(10,"max length is 10chars"),
email: z.email().nonempty("this field camt be empity"),
password:z.string().nonempty("this field camt be empity").min(6,"min length is 6 chars"),
rePassword: z.string().nonempty("this field camt be empity"),
phone : z.string().regex(/^01[0125][0-9]{8}$/)
}).refine((object)=> object.password===object.rePassword,{
    path:["rePassword"],
    error:"password and repassword don`t match"
})

 export type Registerschematype=z.infer<typeof Registerschema>