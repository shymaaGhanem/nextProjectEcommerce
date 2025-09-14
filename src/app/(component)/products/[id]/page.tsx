import ProductDetails from '@/Api/productDetails.api';
import Image from 'next/image';
import React from 'react'

export default async  function productDetails({params}:{params:{id:string}}) {
    const {id} = await params;

 const data = await ProductDetails(id)
   
  return (
    <div className="container w-[90%] mx-auto my-10">
       <div className="flex flex-wrap">
           <div className='w-1/4'>
              <Image width={500} height={500} src={data.imageCover} alt=""/>
           </div>
           <div className='w-3/4'>
               <div className='px-5 h-full flex flex-col justify-between'>
                <div>
                 <h1 className='text-3xl font-semibold pb-4'>{data.title}</h1>
                   <p className="text-gray-600">{data.description}</p>
                </div>
                <div>
                    <h3 className='text-green-700'>{data.category.name}</h3>
                 <div className='flex py-3 flex-wrap items-center justify-between'>
                   <div>
                  <span>{data.price} Egp</span>
                  </div>
                  <div className='flex items-center'>
                   <p>{data.ratingsAverage}</p>
                   <i className='fas fa-star text-amber-300'></i>
                  </div>
                   <button className='btn
                group-hover:translate-y-[0%]
                translate-y-[134%]
                transition-all
                duration-200
                '>Add To Cart</button>
                </div>
                   </div>
               </div>
           </div>

       </div>
    </div>
  )
}
