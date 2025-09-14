"use client"
import { AddToCart } from '@/Api/cartAction/addProductCart.api';
import { CartItemContext } from '@/app/context/cartContext';
import React, { useContext } from 'react'
import { toast } from 'sonner';

export default function AddBtn({id} :{id:string}) {

 const context =useContext(CartItemContext)
 if(!context) { throw new Error('Not Exit') }

 const {setDetails} = context;
  

 async  function addProductToCart(){
   const res = await AddToCart(id);
   if(res.status == 'success'){
    setDetails(res.numOfCartItems)
    toast.success(res.message,{
      position:'top-center',
      duration:2000
    })
   }
 }

//  break 8:00

  return (
    <>
           <button 
                onClick={()=>addProductToCart()}
                className='btn
                group-hover:translate-y-[0%]
                translate-y-[134%]
                transition-all
                duration-200
                '>Add To Cart</button>
    </>
  )
}
