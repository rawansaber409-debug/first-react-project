import React from 'react'

export default function Footer() {
  return <div className=''>
    <div className='container-fluid footer-section text-white   '>
      <div className='row p-5 ' >
        <div className="col-md-4">
          <div className='location'>
            <h2 className='p-2'>LOCATION</h2>
            <p >2215 John Daniel Drive </p>
            <p className=' pt-1'>Clark, MO 65243 </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className='web'>
            <h2 className='p-2'>AROUND THE WEB</h2>
            <div className="icons d-flex align-items-center justify-content-center gap-2 ">
              <i className='fa-brands fa-facebook  '></i>
              <i className='fa-brands  fa-twitter '></i>
              <i className='fa-brands  fa-instagram  '></i>
              <i className='fa-brands  fa-linkedin  '></i>
            </div>

          </div>
        </div>
        <div className="col-md-4">
          <div className='freelancer'>
            <h2 className='p-2'>ABOUT FREELANCER</h2>
            <p >Freelance is a free to use, licensed Bootstrap theme <br /> created by Route </p>

          </div>
        </div>
      </div>

    </div>
    <div className='copyright p-4  '>
      <h3>Copyright © Your Website 2021</h3>


    </div>

  </div>
}
