"use client"
import { clearCart } from '@/Api/cartAction/clearProductCart.api';
import { getLoggedUserCart } from '@/Api/cartAction/getLoggedUserCart.api'
import { RemoveProductCart } from '@/Api/cartAction/removeProductCart.api';
import { UpdateProductCart } from '@/Api/cartAction/updateProductCart.api'
import { CartItemContext } from '@/app/context/cartContext';
import { Product } from '@/app/interface/cart.interface';
import Image from 'next/image';
import Link from 'next/link';
import React, { useContext, useEffect, useState } from 'react'
import { toast } from "sonner";

export default  function Cart() {
const [cartId,setId] = useState<string>('')
const [loading,setLoading] = useState(true)
const [cartList,setList] = useState<Product[]>([])
const [totalPrice,setPrice] = useState(0);


const context =useContext(CartItemContext)
if(!context) { throw new Error('Not Exit')  }

const {setDetails} = context;


function clearAllCart(){
  clearCart()
  getCartData()
}

async function updateCart(id:string,count:number){
 const res = await UpdateProductCart(id,count);
 if(res.status == "success"){
   getCartData();
   toast.success('prodcut updated .. ',{
    position:"top-center",
    duration:2000
   })
 }
}



async function removeSpacificProduct(id:string){
  try{
  await RemoveProductCart(id);
   toast.success('prodcut deleted successfully  .. ',{
    position:"top-center",
    duration:2000
   })
    getCartData()
  }catch(err:unknown){
    toast.error('there ia an error with delete this product .. ',{
    position:"top-center",
    duration:2000
   })
  }
    
    
}




 async function getCartData(){
  try{
const res = await  getLoggedUserCart();
console.log(res)
setId(res.cartId)
setPrice(res.data.totalCartPrice)
console.log(res.numOfCartItems
)
setDetails(res.numOfCartItems)
setList(res.data.products)
setLoading(false)
  }catch(err:unknown){
setLoading(false)
  }

}


useEffect(()=>{
getCartData()
},[])


if(loading){
   return (
     <div className='h-screen flex justify-center items-center'>
        <span className="loader"></span>
    </div>
   )
}

  return (
    <>
        {cartList.length > 0 ? (
  <div className='container w-[90%] mx-auto my-10'>
       <div className='flex flex-wrap'>
              <div className='w-3/4'>
              <button className="bg-red-700 text-white px-7 cursor-pointer py-3 rounded-md" onClick={()=>clearAllCart()}>Clear Cart</button>

<div className="relative overflow-x-auto shadow-md m-3 sm:rounded-lg">
    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" className="px-16 py-3">
                    <span className="sr-only">Image</span>
                </th>
                <th scope="col" className="px-6 py-3">
                    Product
                </th>
                <th scope="col" className="px-6 py-3">
                    Qty
                </th>
                <th scope="col" className="px-6 py-3">
                    Price
                </th>
                <th scope="col" className="px-6 py-3">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>
          {cartList.map((p)=>{
            return <tr key={p._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="p-4">
                    <Image  width={500} height={500} src={p.product.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch"/>
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {p.product.title}
                </td>
                <td className="px-6 py-4">
                    <div className="flex items-center">
                        <button onClick={()=>updateCart(p.product._id,p.count -=1)} className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                            <span className="sr-only">Quantity button</span>
                            <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16"/>
                            </svg>
                        </button>
                        <div>
                            <input type="number" id="first_product" className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block px-2.5 py-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500" placeholder={p.count ? p.count.toString() : ""} required />
                        </div>
                        <button onClick={()=>updateCart(p.product._id,p.count +=1)} className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                            <span className="sr-only">Quantity button</span>
                            <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
                            </svg>
                        </button>
                    </div>
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  {p.price}
                </td>
                <td className="px-6 py-4">
                    <a  onClick={()=>removeSpacificProduct(p.product._id)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Remove</a>
                </td>
            </tr> 
          })}
            
          
        </tbody>
    </table>
</div>

              </div>
              <div className='w-1/4'>
              

<div className="w-full p-5 max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <div className="px-5 pb-5">
        <a href="#">
            <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">ToTal Price </h5>
        </a>
      <div>
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{totalPrice}</span>

        </div>

        <div className='text-end'>
            <Link href={`/checkout/${cartId}`} className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">Pay Now</Link>
        </div>
    </div>
</div>

              </div>
       </div>
    </div>

    ) : (

      <h1 className="text-red-600 text-4xl font-bold text-center my-10">There is no Products..</h1>
    )}
    
    </>

  
  )
}


// break 7:30