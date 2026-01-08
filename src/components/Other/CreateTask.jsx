import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthProvider';
import { setlocalStorage } from '../../utils/LocalStorage';

const CreateTask = () => {

    const [userData, setUserData ] = useContext(AuthContext)

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [date, setDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault()
        
        const newTask = {title,description,date,category,active:false,new_task:true,failed:false,completed:false}
        
        const data = userData
        
        data.forEach((elem)=>{
            if(assignTo === elem.firstname){
                elem.tasks.push(newTask)       
                elem.task_numbers.new_task = elem.task_numbers.new_task + 1               
            }
        })

        setUserData(data)
        localStorage.setItem('employees',JSON.stringify(data))
        
        setTitle('')
        setDescription('')
        setDate('')
        setCategory('')
        setAssignTo('')
    }

    return (
        <div className='p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg'>
            <h2 className='text-xl font-semibold text-indigo-900 mb-6'>Create New Task</h2>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='flex flex-col gap-6' >
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <div className='space-y-4'>
                        <div>
                            <h3 className='text-sm text-indigo-800 mb-1'>Task Title</h3>
                            <input
                            value={title}
                            onChange={(e)=>{
                                setTitle(e.target.value)
                            }}
                            className='w-full text-sm py-2 px-3 rounded-lg outline-none bg-white/50 border-2 border-indigo-100 focus:border-indigo-400 transition-colors placeholder:text-indigo-400' type="text" placeholder='Make UI design' />
                        </div>
                        <div>
                            <h3 className='text-sm text-indigo-800 mb-1'>Date</h3>
                            <input
                            value={date}
                            onChange={(e)=>{
                                setDate(e.target.value)
                            }}
                            className='w-full text-sm py-2 px-3 rounded-lg outline-none bg-white/50 border-2 border-indigo-100 focus:border-indigo-400 transition-colors' type="date" />
                        </div>
                    </div>
                    <div className='space-y-4'>
                        <div>
                            <h3 className='text-sm text-indigo-800 mb-1'>Assign to</h3>
                            <input
                            value={assignTo}
                            onChange={(e)=>{
                                setAssignTo(e.target.value)
                            }}
                            className='w-full text-sm py-2 px-3 rounded-lg outline-none bg-white/50 border-2 border-indigo-100 focus:border-indigo-400 transition-colors placeholder:text-indigo-400' type="text" placeholder='employee name' />
                        </div>
                        <div>
                            <h3 className='text-sm text-indigo-800 mb-1'>Category</h3>
                            <input
                            value={category}
                            onChange={(e)=>{
                                setCategory(e.target.value)
                            }}
                            className='w-full text-sm py-2 px-3 rounded-lg outline-none bg-white/50 border-2 border-indigo-100 focus:border-indigo-400 transition-colors placeholder:text-indigo-400' type="text" placeholder='dev, design, etc.' />
                        </div>
                    </div>
                </div>
                
                <div>
                    <h3 className='text-sm text-indigo-800 mb-1'>Description</h3>
                    <textarea 
                    value={description}
                    onChange={(e)=>{
                        setDescription(e.target.value)
                    }}
                    className='w-full h-32 text-sm py-2 px-3 rounded-lg outline-none bg-white/50 border-2 border-indigo-100 focus:border-indigo-400 transition-colors placeholder:text-indigo-400' 
                    placeholder='Enter task description...'></textarea>
                </div>
                <button className='bg-purple-600 hover:bg-purple-700 text-white py-3 px-5 rounded-lg text-sm w-full shadow-md hover:shadow-lg transition-all duration-200'>Create Task</button>
            </form>
        </div>
    )
}

export default CreateTask