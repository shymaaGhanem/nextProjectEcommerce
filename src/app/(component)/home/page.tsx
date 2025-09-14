import AllCategory from '@/app/_components/AllCategory/page'
import MainSlider from '@/app/_components/mainSlider/page'
import React from 'react'
import Products from '../products/page'

export default function HomeComponent() {
  return (
    <>
     <MainSlider/>
     <AllCategory/>
     <Products/>
    </>
  )
}
