import React from 'react'
import Sidebar from '../Components/AdminComponents/Sidebar'
import { assests } from '../Assests/assests'
import Image from 'next/image'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function Layout({ children }) {
    return (
        <>
            <ToastContainer theme='dark' />
            <div className='flex'>
                <Sidebar />
                <div className='flex flex-col w-full'>
                    <div className='flex item-center justify-between w-full py-3 max-h-[60px] px-12 border-b border-black'>
                        <h3 className='font-medium'>Admin Panel</h3>
                        <Image src={assests.profile} alt="" width={40} />
                    </div>
                    {children}
                </div>
            </div>
        </>
    )
}