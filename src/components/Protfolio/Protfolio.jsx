import React from 'react'
import SectionTitle from '../SectionTitle/SectionTitle'
import poert1 from '../../image/poert1.png'
import port2 from '../../image/port2.png'
import port3 from '../../image/port3.png'
export default function Protfolio() {
  return (
    <div className='protflio-section'>
      <SectionTitle  title="portfolio component"/>
      <div className="container py-3">
        <div className="row  g-5">
            
            <div className="col-md-4 ">
                <div className='layer-img position-relative overflow-hidden'>
                     <div className="protflio-img ">
                    <img src={poert1} alt='poert1'/>
                </div>
                <div className='layer'>
                    <div className="layer-icon">
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    
                </div>
                </div>
               
            </div>
            <div className="col-md-4 ">
                <div className='layer-img position-relative overflow-hidden'>
                     <div className="protflio-img ">
                    <img src={port2} alt='poert2'/>
                </div>
                <div className='layer'>
                    <div className="layer-icon">
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    
                </div>
                </div>
               
            </div>
            <div className="col-md-4 ">
                <div className='layer-img position-relative overflow-hidden'>
                     <div className="protflio-img ">
                    <img src={port3} alt='poert3'/>
                </div>
                <div className='layer'>
                    <div className="layer-icon">
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    
                </div>
                </div>
               
            </div>
            <div className="col-md-4 ">
                <div className='layer-img position-relative overflow-hidden'>
                     <div className="protflio-img ">
                    <img src={poert1} alt='poert1'/>
                </div>
                <div className='layer'>
                    <div className="layer-icon">
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    
                </div>
                </div>
               
            </div>
            <div className="col-md-4 ">
                <div className='layer-img position-relative overflow-hidden'>
                     <div className="protflio-img ">
                    <img src={port2} alt='port2'/>
                </div>
                <div className='layer'>
                    <div className="layer-icon">
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    
                </div>
                </div>
               
            </div>
            <div className="col-md-4 ">
                <div className='layer-img position-relative overflow-hidden'>
                     <div className="protflio-img ">
                    <img src={port3} alt='port3'/>
                </div>
                <div className='layer'>
                    <div className="layer-icon">
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    
                </div>
                </div>
               
            </div>
           
           
        </div>
      </div>
    </div>
  )
}
