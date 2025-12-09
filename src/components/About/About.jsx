import React from 'react'
import SectionTitle from '../SectionTitle/SectionTitle'

export default function About() {
    
  return (
    <div className='text-white about-section p-5  '>
       <SectionTitle  title="about component"/>
       <div className='container'>
       <div className='row justify-content-center pt-4 px-5  '>
        <div className=' col-md-6  mb-3 '>
          <p>Freelancer is a free bootstrap theme created by Route.  The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy  customization.</p>
        </div>
        
        <div className=' col-md-6  mb-3  '>
          <p>Freelancer is a free bootstrap theme created by Route. The  download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy  customization.</p>
        </div>
       </div>
       </div>
    </div>
  )
}
