"use client";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { registerSchema } from './../../schema/register.schema';
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { IsignUp } from "@/app/interface/signup.interface";

export default function Signup() {
const router = useRouter()
  const form = useForm({
    defaultValues:{
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema)
  });

  async function handleRegister(value: IsignUp) {
    //call api
    try{
     const response = await  axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup',value);
     if(response.data.message == "success"){
      // toastr
       toast.success('Register successfull....!',{position:'top-center',duration:3000})
      // navigate login
      router.push('/signin')
     }
    }catch (err: unknown) {
  if (err instanceof AxiosError) {
    const errorMessage = err.response?.data?.message || "Something went wrong. Please try again.";
    toast.error(errorMessage, { position: "top-center", duration: 3000 });
  } else {
    toast.error("Unexpected error occurred", { position: "top-center", duration: 3000 });
  }
}
    
  }


  return (
    <div className="container w-[50%] mx-auto my-10 bg-gray-100 rounded-md p-10">
      <h1 className="text-4xl text-green-700 text-center">Register Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name :</FormLabel>
                <FormControl>
                  <Input placeholder="name"  {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email :</FormLabel>
                <FormControl>
                  <Input placeholder="email" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password :</FormLabel>
                <FormControl>
                  <Input placeholder="password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>confirm password :</FormLabel>
                <FormControl>
                  <Input placeholder="confirm password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone :</FormLabel>
                <FormControl>
                  <Input placeholder="phone" type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        <button className="text-white bg-green-700 py-3 my-3 rounded-md w-full">Register</button>

        </form>
      </Form>
    </div>
  );
}
// break 7:40