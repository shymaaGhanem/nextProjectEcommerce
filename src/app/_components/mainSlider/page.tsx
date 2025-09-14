"use client";
import React from 'react'
import Img1 from '../../../../public/images/slider-image-1.jpeg';
import Img2 from '../../../../public/images/slider-image-2.jpeg';
import Img3 from '../../../../public/images/slider-image-3.jpeg';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Autoplay } from'swiper/modules';

import 'swiper/css';

export default function MainSlider() {
  return (
    <div className=''>
<div className='flex flex-wrap'>
        <div className='w-full'>
         <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{delay:1000}}
    >
      <SwiperSlide> <Image src={Img1} alt="img4" className="h-[500px] w-full"/></SwiperSlide>
      <SwiperSlide> <Image src={Img2} alt="img4" className="h-[500px] w-full"/></SwiperSlide>
      <SwiperSlide> <Image src={Img3} alt="img4" className="h-[500px] w-full"/></SwiperSlide>
     </Swiper>
        </div>
    </div>
    </div>
    
  )
}
