import React from 'react'
import Image from 'next/image'
import { assests } from '@/app/Assests/assests'
import Link from 'next/link'
const Sidebar = () => {
    return (
        <div className='flex flex-col bg-slate-100'>
            <div className='px-2 sm:pl-14 py-3 border borser-black'>
                <Link href="/" className="inline-block cursor-pointer">
                <Image src={assests.logo} alt="" width={120} />
                </Link>
            </div>
            <div className='w-28 sm:w-80 h-[100vh] relative py-12 border border-black'>
                <div className='w-[50%] sm:w-[80%] absolute right-0'>
                    <Link  href="/admin/addProduct" className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
                        <Image alt='' src={assests.addIcon} width={28} /> <p>Add blogs</p>

                    </Link>
                    <Link href="/admin/blogList" className=' mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
                <Image alt='' src={assests.blog} width={28}/> <p>Blog lists</p>

            </Link>
            <Link href="/admin/subscriptions" className=' mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000]'>
                <Image alt='' src={assests.email} width={28}/> <p>Subscriptions</p>

            </Link>
                </div>


            </div>
        </div>
    )
}

export default Sidebar