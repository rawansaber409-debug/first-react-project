import React, { useState } from 'react'



export default function SectionTitle({title}) {


  return (
    <>
        <div className='pt-3  text-center '>
          <h2 className='text-uppercase fw-bold fs-1'>{title}</h2>
          <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
            <div className='line'></div>
          <i className="fa-solid fa-star  fs-5"></i>
           <div className='line'></div>
        
      </div>


        </div>
    </>
  )
}
