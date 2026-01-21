import React from 'react'

const Project = () => {
  return (
    <div id='project' className='min-h-screen w-full flex flex-col items-center 
    justify-center gap-20 p-10 md:p-16 xl:px-32'>
      <h1 className='text-center text-5xl font-light'> Projects </h1>
      <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5'>
        <div className='text-left space-y-2 border-2 hover:scale-105 
        transition-all duration-200 cursor-pointer px-8 py-10 border-teal-500 rounded-lg hover:bg-teal-50'>
          <h1 className='text-xl font-semibold'> Projects </h1>
          <h3 className='text-xl text-gray-700'> Project 1 </h3>
          <p className='text-sm text-gray-600'>Python Django Project</p>
        </div>

        <div className='text-left space-y-2 border-2 hover:scale-105 
        transition-all duration-200 cursor-pointer px-8 py-10 border-teal-500 rounded-lg hover:bg-teal-50'>
          <h1 className='text-xl font-semibold'> Projects </h1>
          <h3 className='text-xl text-gray-700'> Project 2 </h3>
          <p className='text-sm text-gray-600'>Python Django Project</p>
        </div>

        <div className='text-left space-y-2 border-2 hover:scale-105 
        transition-all duration-200 cursor-pointer px-8 py-10 border-teal-500 rounded-lg hover:bg-teal-50'>
          <h1 className='text-xl font-semibold'> Projects </h1>
          <h3 className='text-xl text-gray-700'> Project 3 </h3>
          <p className='text-sm text-gray-600'>Python Django Project</p>
        </div>

        <div className='text-left space-y-2 border-2 hover:scale-105 
        transition-all duration-200 cursor-pointer px-8 py-10 border-teal-500 rounded-lg hover:bg-teal-50'>
          <h1 className='text-xl font-semibold'> Projects </h1>
          <h3 className='text-xl text-gray-700'> Project 4 </h3>
          <p className='text-sm text-gray-600'>Python Django Project</p>
        </div>

        <div className='text-left space-y-2 border-2 hover:scale-105 
        transition-all duration-200 cursor-pointer px-8 py-10 border-teal-500 rounded-lg hover:bg-teal-50'>
          <h1 className='text-xl font-semibold'> Projects </h1>
          <h3 className='text-xl text-gray-700'> Project 5 </h3>
          <p className='text-sm text-gray-600'>Python Django Project</p>
        </div>

         <div className='text-left space-y-2 border-2 hover:scale-105 
        transition-all duration-200 cursor-pointer px-8 py-10 border-teal-500 rounded-lg hover:bg-teal-50'>
          <h1 className='text-xl font-semibold'> Projects </h1>
          <h3 className='text-xl text-gray-700'> Project 6 </h3>
          <p className='text-sm text-gray-600'>Python Django Project</p>
        </div>
        
      </div>
    </div>
  )
}

export default Project