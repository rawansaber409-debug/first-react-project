import React from 'react'
import SectionTitle from '../SectionTitle/SectionTitle'
import Avatar from '../../image/avataaars.svg'
 
export default function Home() {
  
  return (
    <div className='home-section text-white p-5 ' >
      <div className='image'>
        <img src={Avatar} alt="Avatar"/>
      </div>
        <h2>  <SectionTitle  title="start framework"/> </h2>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      
    </div>
  )
}
