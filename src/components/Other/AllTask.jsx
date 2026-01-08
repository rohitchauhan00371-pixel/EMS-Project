import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {

    const [userData] = useContext(AuthContext)

    return (
        <div className='p-6'>
            <h2 className='text-xl font-semibold text-indigo-900 mb-6'>Task Overview</h2>
            <div className='bg-white/90 backdrop-blur-sm rounded-lg border border-white/20 shadow-md overflow-hidden'>
                <div className='bg-white/80 backdrop-blur-sm flex justify-between py-4 px-6 border-b border-white/20'>
                    <h2 className='w-1/5 text-indigo-900 font-medium'>Employee Name</h2>
                    <h3 className='w-1/5 text-indigo-900 font-medium'>New Task</h3>
                    <h5 className='w-1/5 text-indigo-900 font-medium'>Active Task</h5>
                    <h5 className='w-1/5 text-indigo-900 font-medium'>Completed</h5>
                    <h5 className='w-1/5 text-indigo-900 font-medium'>Failed</h5>
                </div>
                <div className='divide-y divide-white/20'>
                    {userData.map((elem,idx)=>{
                        return (
                            <div key={idx} className='bg-white/80 backdrop-blur-sm flex justify-between py-4 px-6 hover:bg-white/90 transition-all duration-200'>
                                <h2 className='w-1/5 text-indigo-800 font-medium'>{elem.firstname}</h2>
                                <h3 className='w-1/5 text-indigo-800'>{elem.task_numbers.new_task}</h3>
                                <h5 className='w-1/5 text-indigo-800'>{elem.task_numbers.active}</h5>
                                <h5 className='w-1/5 text-indigo-800'>{elem.task_numbers.completed}</h5>
                                <h5 className='w-1/5 text-indigo-800'>{elem.task_numbers.failed}</h5>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default AllTask