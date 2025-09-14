import React from 'react';
import CategoriesSlider from '../categorySlider/page';
import getAllCategories from '@/Api/category.Api';


export default async  function AllCategory() {
     const data = await  getAllCategories()
     console.log(data)
  return (
    <div>
        <CategoriesSlider dataList={data}/>
    </div>
  )
}
