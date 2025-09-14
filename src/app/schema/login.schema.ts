import * as z from "zod";


export const loginSchema = z.object({
   email:z.email().nonempty("Email is required"),
   password:z.string().nonempty("password is required"),
})
