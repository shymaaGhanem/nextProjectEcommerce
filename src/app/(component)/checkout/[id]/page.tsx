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
import { checkOutSchema } from "@/app/schema/checkout.schema";
import { onlinePayment } from "@/Api/payment/checkout.api";
import { useParams } from "next/navigation";
import { ICheckOut } from "@/app/interface/address.interface";

export default function CheckOut() {
  const {id}:{id:string} =useParams()

  const form = useForm({
    defaultValues:{
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkOutSchema)
  });

  async function handlePayment(value:ICheckOut) {
   
   const data =await  onlinePayment(value,id)
    console.log(data)
    if(data.status === 'success'){
      window.location.href= data.session.url
      }
  }


  return (
    <div className="container w-[50%] mx-auto my-10 bg-gray-100 rounded-md p-10">
      <h1 className="text-4xl text-green-700 text-center">Pay Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handlePayment)}>
         
          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Details:</FormLabel>
                <FormControl>
                  <Input placeholder="details" type="text" {...field} />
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

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City :</FormLabel>
                <FormControl>
                  <Input placeholder="city" type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
       

        <button className="text-white bg-green-700 py-3 my-3 rounded-md w-full">Send</button>

        </form>
      </Form>
    </div>
  );
}

// development
// production
// build 
// npm run build