import React from 'react'
import { assests } from '../Assests/assests'
import Image from 'next/image'
const BlogTableItem = ({authorImg, title, author, id, date, deleteBlog}) => {
    const blogDate = new Date(date)
  return (
    <tr key={id} className='bg-white border-b'>
        <th scope='row' className='flex item-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
            <Image width={40} height={40} src={authorImg? authorImg: assests.profile} alt=''/>
            <p className='content-center'>{author? author: "No author"}</p>
        </th>
        <td className='px-6 py-4'>
            {title? title:"no title"}
        </td>
        <td className='px-6 py-4'>
            {blogDate.toString()}
        </td>
        <td onClick={()=>deleteBlog(id)} className='px-6 py-4 cursor-pointer'>
            x
        </td>
    </tr>
  )
}

export default BlogTableItem