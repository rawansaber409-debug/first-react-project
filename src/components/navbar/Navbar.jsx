import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { Link , NavLink } from 'react-router-dom';


export default function MyNavbar() {
  return (
    
    <Navbar expand="lg" className="navbar py-4 fixed-top position-sticky end-0 start-0 z-2 pb-4 ">
      <Container  >
        <Navbar.Brand className='home-page text-white fs-3 fw-bold' href="/">START FRAMEWORK</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto ps-3 pe-3 ">
           <li><NavLink className='text-white text-decoration-none fs-6 fw-bold me-3' to="/about">ABOUT</NavLink></li> 
           <li> <NavLink className='text-white text-decoration-none fs-6 fw-bold me-3' to="protfolio">PORTFOLIO</NavLink></li>
           <li><NavLink className='text-white text-decoration-none fs-6 fw-bold me-3' to="contact">CONTACT</NavLink></li> 
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
   
  );
}



