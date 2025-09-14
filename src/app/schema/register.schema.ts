import * as z from "zod";


export const registerSchema = z.object({
   name: z.string().nonempty("Name is Required").min(3,"min length is 3").max(10,"max length is 10"),
   email:z.email().nonempty("Email is required"),
   password:z.string().nonempty("password is required"),
   rePassword:z.string().nonempty("confirm password is required"),
   phone:z.string().nonempty("phone is required").regex(/^01[0251][0-9]{8}$/)
})
.refine((object)=>object.password === object.rePassword,{
    path:["rePassword"],
    error:"password & rePassword not matched..!"
})