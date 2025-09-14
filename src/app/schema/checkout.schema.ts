import * as z from "zod";


export const checkOutSchema = z.object({
   details:z.string().nonempty("details is required"),
   phone:z.string().nonempty("phone is required"),
   city:z.string().nonempty("city is required"),
})
