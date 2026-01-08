import React from 'react';
import Header from '../other/Header';
import CreateTask from '../other/CreateTask';
import AllTask from '../other/AllTask';

const AdminDashboard =(props) => {
    return (
        <div className='min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600 p-8'>
            <div className='max-w-7xl mx-auto space-y-8'>
                <div className='bg-white/80 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6'>
                    <Header changeUser={props.changeUser} />
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                    <div className='bg-white/80 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg'>
                        <CreateTask />
                    </div>
                    <div className='bg-white/80 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg'>
                        <AllTask />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard