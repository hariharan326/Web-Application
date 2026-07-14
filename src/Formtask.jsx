import React from 'react'

const Formtask = () => {
    
    
    
  return (
    <div className=''>
        <h1 className='text-3xl mb-4 ml-[43vw] '>LOGIN FORM</h1>
    <div className='w-[100vw] h-[5ovh] flex justify-center items-center mt-[170px]'>
       
      <form  className='w-[40vw] h-[50vh]  bg-gray-800 text-white rounded-lg mt-0'>
        <div>
            <label htmlFor="" className='ml-28' >firstname:</label>
            <input type="text" className='border mt-4  rounded-md' />
        </div>
        <div>
            <label htmlFor="" className='ml-28'>lastname:</label>
            <input type="text" className='border mt-4 rounded-md' />
        </div>
        <div>
            <label htmlFor="" className='ml-28'>email:</label>
            <input type="email"  className='border mt-4  ml-7 rounded-md' />
        </div>
        <div>
            <label htmlFor="" className='ml-28'>password:</label>
            <input type="password" className='border mt-4  rounded-md'/>
        </div>
        <div>
            <button className='ml-28 mt-4  border rounded-md hover:bg-black'>
                submit
            </button>
        </div>
        
      </form>
    </div>
    </div>
  )
}

export default Formtask
