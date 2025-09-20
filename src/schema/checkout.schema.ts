
import * as z from "zod"

export const checkoutschema = 
z.object({
details: z.string().nonempty("detwalis can`t be empity"),
phone:z.string().nonempty("phone can`t be empity").regex(/^01[0125][0-9]{8}$/,"not valid phone number"),
city:z.string().nonempty("city can`t be empity"),
})

 export type checkoutschematype=z.infer<typeof checkoutschema>