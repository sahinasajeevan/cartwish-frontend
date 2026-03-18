
import React from 'react'
import HeroSection from './HeroSection'
import iphone from "../../assets/iphone.png"
import mac from "../../assets/mac.png"
import FeaturedProducts from './FeaturedProducts'

const HomePage = () => {
  return (
    <>
    <HeroSection  title="Buy iphone 14 pro" subtitle="Experience the power of the latest iphone 14 with our most pro
    camera ever." link="/product/682eb246b2189a95defb7e33" image={iphone}/>

    <FeaturedProducts />
     <HeroSection  title="Build the ultimate setup" subtitle="Experience the power of the latest iphone 14 with our most pro
    camera ever." link="/product/682eb246b2189a95defb7e3b" image={mac}/>
     
      </>
  )
}

export default HomePage