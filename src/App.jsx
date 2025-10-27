import React from 'react'
import { X } from 'lucide-react';
import { useState } from 'react';
const App = () => {
  const[title,setTitle]=useState("");
  const[detail,setDetail]=useState("");

  const[task,setTask]=useState([]);

  const submitHandler=(e)=>{ 
    e.preventDefault();
    const copyTask=[...task]
    copyTask.push({title,detail})
    setTask(copyTask)
    setTitle("");
    setDetail("");
  }


  const handleDelete=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1)
    setTask(copyTask);
  }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{submitHandler(e)}} className='flex items-start lg:w-1/2 gap-4 flex-col p-10 text-white'>
        <h1 className='font-bold text-3xl'>Add Notes</h1>

        
        <input
         type="text"
         placeholder='Enter Notes Heading'
         className='px-5 py-2 font-medium border-rounded-2xl w-full border outline-none border-s--500'
         value={title}
         onChange={(e)=>{
            setTitle(e.target.value)
         }}
          />


       
        <textarea 
        type="text"
        placeholder='Enter Details'
        className='px-5 py-6 font-medium  h-32 border-rounded-2xl  w-full border outline-none border-s--300'
        value={detail}
        onChange={(e)=>{
          setDetail(e.target.value);
        }}
         />
      <button className='bg-white text-black px-5 py-5 w-full outline-none  rounded font-medium active:scale-95 hover:bg-gray-200 hover:cursor-pointer'>Add Notes</button>
      </form>
      <div className=' p-10 lg:w-1/2 lg:border-l-2'>
      <h1 className='font-bold text-3xl'>Recent Notes</h1>
      <div className='flex flex-wrap gap-4 mt-5 justify-start h-full items-start overflow-auto'>
        {task.map((elem,idx)=>{
          return <div key={idx} className='h-52 w-42 rounded-2xl bg-white'>
            <button  onClick={()=>{handleDelete(idx)}}    className='text-black object-cover mx-2 bg-gray-300 w-6 rounded-2xl mt-2 hover:cursor-pointer hover:bg-gray-400'><X size={25} /></button>
            <h2 className='text-black font-bold pt-1 px-4'>{elem.title}</h2>
            <p className='text-gray-600 text-xs overflow-hidden wrap-break-words mt-2 px-4'>{elem.detail}</p>
          </div>
        })}
      </div>
      </div>
    </div>
    
  )
}
        // <div className='h-52 w-42  rounded-2xl bg-white'></div>
export default App
