import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar/Navbar'
import Footer from './components/navbar/footer/Footer'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Layout from './components/layout/Layout'
import Title from './components/SectionTitle/SectionTitle'
import Home from './components/Home/Home'
import About from './components/About/About'
import Protfolio from './components/Protfolio/Protfolio'
import Contact from './components/Contact/Contact'



 let x = createBrowserRouter([
  {path: "" , element:<Layout/> , children : [
    {index:true , element:<Home/>},
    {path:"about" , element:<About/>},
    {path:"protfolio" , element:<Protfolio/>},
    {path:"contact" , element:<Contact/>},

  ] }

])

function App() {
  

  return (
    <>
       <RouterProvider router={x}></RouterProvider>
      
    </>
  )
}

export default App
