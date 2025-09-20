import * as z from "zod"

export const ForgetPasswordSchema = z.object({
email: z.email().nonempty("this field camt be empity"),
})

 export type ForgetPasswordSchemaType=z.infer<typeof ForgetPasswordSchema>