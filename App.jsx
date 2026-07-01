import React, { useState } from 'react'

function App() {
  const [note,setNote] = useState('')
  const [details,setDetails] = useState('')
  const [tasks,setTasks]= useState([])

  function Notehandler(e){
    e.preventDefault()
    const newTask = [...tasks]
    newTask.push({note,details})
    setTasks(newTask)
    setNote('')
    setDetails('')
  }

  function deleteNote(idx){
    const copyTask = [...tasks]
    copyTask.splice(idx,1)
    setTasks(copyTask)
  }

  return (
    <div className='h-screen w-full bg-black text-white'>
      <form className='flex gap-4 p-10'onSubmit={function(e){
          Notehandler(e)
      }}>
        <div className='flex items-start flex-col w-1/2 gap-4 '>
        <h1 className='font-bold text-2xl'>Add Notes</h1>
          <input type="text" placeholder='Enter Notes Heading' className='px-5 py-2 font-medium w-13/14 border-2 rounded' value={note} onChange={(e)=>{
            setNote(e.target.value)
          }} />
          
          <input type="text" placeholder='Write details' className='px-5 py-2 font-medium
          w-13/14 border-2 rounded h-30 text-gray-300'  value={details} onChange={(e)=>{
            setDetails(e.target.value)
          }}  />
          <button className='px-5 py-2 w-13/14 active:scale-95 rounded bg-white text-black font-medium cursor-pointer'>Add Note</button>
        </div>
  <div className=' p-10 border-l-2'>
     <h1 className='text-3xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap gap-10 mt-5 h-full overflow-hidden'>
        {tasks.map(function(elem , idx){
          return <div key={idx} className="h-52 relative w-40 bg-cover rounded-2xl text-black py-9 px-4 bg-[url('https://cdn.pixabay.com/photo/2013/07/13/11/55/notes-158958_1280.png')]">
            <h3 className='absolute top-5 right-4 p-4 text-xl cursor-pointer active:scale-95'onClick={()=>{
              deleteNote(idx)
            }}><i className="ri-close-line"></i></h3>
            <h3 className='text-xl font-bold leading-tight'>{elem.note}</h3>
            <p>{elem.details}</p>
          </div>
        })}
      </div>

      </div>
      </form>
  
    </div>
  )
}

export default App