'use client'
import React from 'react'
import Image from "next/image";
import Landing from "./components/landing";
import About from "./components/about";
import Service from "./components/services";
import Contact from "./components/contact";


const page = () => {
  return (
    <div>
      <Landing />
      <About />
      <Service />
      <Contact />
    </div>
    
  )
}

export default page


