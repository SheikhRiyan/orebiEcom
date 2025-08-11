import React from 'react'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <Link to={"/shop"}>
    <div className="bg-[url('/src/assets/bannerBg.png')] h-[590px] bg-no-repeat bg-center bg-cover" ></div>
    </Link>
  )
}

export default Banner