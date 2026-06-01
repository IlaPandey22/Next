import React from 'react'
import Image from 'next/image'
import { assests } from '../Assests/assests'
const Footer = () => {
  return (
    <div className='flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center'>
        <Image src={assests.logo} alt='' width={120}/>
        <p className='text-sm text-white'>All right resserved. Copyright @blogger</p>
        <div className='flex'>
            <Image src={assests.facebook} width={40}  alt=''/>
            <Image src={assests.insta} width={40} alt=""/>
            <Image src={assests.twitter} width={40} alt=""/>
        </div>
    </div>
  )
}

export default Footer