import React from 'react'

const RightCardContent = (props) => {
  return (
            <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full  h-15 w-15 text-2xl font-bold flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-lg leading-normal text-white rounded- mb-10'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae animi mollitia nobis magni doloremque quia!</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white font-semibold px-7 rounded-full px-8 py-3'>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-semibold rounded-full px-4 py-3'><i class="ri-arrow-right-long-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent