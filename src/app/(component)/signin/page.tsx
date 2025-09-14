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
import { loginSchema } from './../../schema/login.schema';
import {signIn} from 'next-auth/react'
import { IsignUp } from "@/app/interface/signup.interface";

export default function Login() {
  const form = useForm({
    defaultValues:{
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema)
  });

  async function handleRegister(value: IsignUp) {


    signIn("credentials",{
      email:value?.email,
      password:value?.password,
      redirect:true,
      callbackUrl:'/home'
    })    
  }


  return (
    <div className="container w-[50%] mx-auto my-10 bg-gray-100 rounded-md p-10">
      <h1 className="text-4xl text-green-700 text-center">Login Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
         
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
       

        <button className="text-white bg-green-700 py-3 my-3 rounded-md w-full">Login</button>

        </form>
      </Form>
    </div>
  );
}
