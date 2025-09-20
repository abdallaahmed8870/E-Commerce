import * as z from "zod"

export const Loginschema = z.object({
email: z.email().nonempty("this field camt be empity"),
password:z.string().nonempty("this field camt be empity").min(6,"min length is 6 chars"),
})

 export type Loginschematype=z.infer<typeof Loginschema>