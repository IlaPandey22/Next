import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { blog_data,assests } from '../Assests/assests';

const BlogItem = ({title, description, category, image, id})=>{
    return(
        <div className='max-w-[330px] sm:max-w-[300px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000]'>
            <Link href={`/blogs/${id}`}>
            <Image src={image} height={400} width={400} className='border-b border-black' alt=''/>
            </Link>
            <p className='ml-5 mt-5 px-1 inline-block bg-black text-white text-sm'>{category}</p>
            <div>
                <h5 className='mb-2 text-lg font-medium tracking-tight text-gray-900'>{title}</h5>
                <p className='mb-3 text-sm tracking-tight text-gray-700' 
                dangerouslySetInnerHTML={{__html:description.slice(0,120)}}
                ></p>
                <Link href={`/blogs/${id}`} className='inline-flex items-center py-2 font-semibold text-center'>
                
                    Read more <Image src={assests.arrow} alt="" width={12} className=',l-2'/>
                </Link>
            </div>
        </div>
    )
}

export default BlogItem;