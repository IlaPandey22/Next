import BlogDescription from '@/app/Components/BlogDescription';
import React from 'react';

const page = async ({ params }) => {
  const { id } = await params


  return (
    <div>
        <BlogDescription id={id}/>
    </div>
  )
}

export default page;