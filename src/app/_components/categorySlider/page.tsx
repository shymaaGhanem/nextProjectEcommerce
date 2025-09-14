"use client";
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { allCategory, Icategory } from './../../interface/category.interface';
import {Autoplay } from'swiper/modules';
import Image from 'next/image';

interface CategoriesSliderProps {
  dataList: allCategory;
}

export default function CategoriesSlider({ dataList }: CategoriesSliderProps) {
  return (
    <div className='w-[90%] mx-auto'>
       <h2 className='text-4xl font-extralight py-3'>Shop Popular Category....</h2>
      <Swiper
      spaceBetween={0}
      slidesPerView={6}
      modules={[Autoplay]}
      autoplay={{delay:1000}}
    >
      {dataList.map((category:Icategory)=> <SwiperSlide key={category._id}>
        <Image width={1000} height={1000} src={category.image} alt={category.name} className='h-[200px] w-full'/>
        <p className='text-center'>{category.name}</p>
      </SwiperSlide>)}
    
    </Swiper>
    </div>
  )
}
