'use client'
import React, {useEffect, useState} from 'react'
import { assests, blog_data } from '../Assests/assests'
import Image from 'next/image'
import axios from 'axios'
import { useParams } from 'next/navigation'
import Link from 'next/link'


const BlogDescription = () => {

  const params = useParams();

    const [data, setData] = useState(null)
     const fetchBlogData = async()=>{
     const response = await axios.get('/api/blog', {
      params:{
        id:params?.id
      }
     })
     setData(response.data)
     console.log("ila",response)
      }
    
      useEffect(()=>{
       fetchBlogData();
      },[])
  return (
    data && 
    <>
    
    <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
         <div className='flex justify-between items-center'>
          <Link href="/" className="inline-block cursor-pointer">
            <Image src={assests.logo} alt='' width={180} className="w-[130px] sm:w-auto height={500}"/>
            </Link>
            <button className='flex items-center gap-2 font-medium py-1 px-3'>
                GetStarted
            </button>

         </div>
         <div className='text-center my-24'>
          <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>
          <Image className='border border-white mx-auto mt-6 rounded-full' src={data.authorImg} alt="" width={100} height={500}/>
          <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>

         </div>
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
      <Image className='border-4 border-white' src={data.image} width={1000} height={300} alt=""/>
      <div className='blog-content' dangerouslySetInnerHTML={{__html:data.description}}>

      </div>

    </div>
    </>
    
  )
}

export default BlogDescription