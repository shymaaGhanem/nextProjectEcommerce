"use client"
import { CartItemContext } from '@/app/context/cartContext'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import React, { useContext } from 'react'

export default function Navbar() {

  const {data:session} =useSession()

 const context =useContext(CartItemContext)
 if(!context) { throw new Error('Not Exit')  }
 
 const {dataDetails} = context;
 

    function logOut(){
      signOut({callbackUrl:'/signin'})
    }

  return (
    <nav className='bg-gray-200 py-5'>
      <div className='container flex gap-4  flex-wrap justify-center md:justify-between items-center w-[90%] mx-auto '>
          <div>
              <ul className='flex items-center lg:gap-6 gap-4'>
                <li className='text-2xl font-bold'>
                <i className="fa-solid fa-cart-shopping text-green-700"></i>   
                <span >FreshCart</span></li>
                <li><Link href="/home" className='hover:text-green-700 transition-colors duration-200'>Home</Link></li>
                <li><Link href="/products" className='hover:text-green-700 transition-colors duration-200'>Product</Link></li>
                <li><Link href="/categories" className='hover:text-green-700 transition-colors duration-200'>Categories</Link></li>
              {session &&
              (
                <li><Link href="/cart" className='hover:text-green-700 transition-colors duration-200'>
                  
<button type="button" className="relative inline-flex items-center p-3 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">
<i className="fa-solid fa-cart-shopping"></i>
  <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-900">{dataDetails}</div>
</button>

                  </Link></li>
              )
              }
                <li><Link href="/brands" className='hover:text-green-700 transition-colors duration-200'>Brands</Link></li>
              </ul>
          </div>
          <div>
           <ul className='flex flex-wrap items-center gap-4 lg:gap-6'>
            {session ? 
            <>
            <li><a onClick={()=>logOut()} className='cursor-pointer hover:text-green-700 transition-colors duration-200'>Logout</a></li>
            <li><a className='hover:text-green-700 transition-colors duration-200'>Hi {session?.user?.name}</a></li>
            </> :
            
            <>
             <li>
                <a><i className='fab fa-facebook'></i></a>
                <a><i className='fab fa-twitter'></i></a>
                <a><i className='fab fa-instagram'></i></a>
                <a><i className='fab fa-youtube'></i></a>
            </li>
            <li><Link href="/signin" className='hover:text-green-700 transition-colors duration-200'>Login</Link></li>
            <li><Link href="/signup"  className='hover:text-green-700 transition-colors duration-200'>Registration</Link></li>
            </>}
          
          </ul>
          </div>
      </div>
     </nav>
  )
}
