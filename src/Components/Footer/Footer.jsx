import React from 'react'
import logo from '../../assets/logo-BfNap0Pe.png';


export default function Footer() {
    return (
        <>
            <div className='bg-white font-[cursive] sm:px-5 lg:px-20 relative bottom-0 z-[999]'>
                <div className='flex justify-between sm:py-5 lg:py-10'>
                    <div className='flex gap-3'>
                        <img className='w-[50px]' src={logo} alt="" />
                        <a href="" className='text-2xl font-bold'>Recipe</a>
                    </div>
                    <div>
                        <p className='text-end text-2xl font-bold text-blue-700'>Route</p>
                    </div>
                </div>
                <div className='w-full h-0.5 bg-gray-200'></div>
                <p className='text-gray-500 text-center text-sm p-4'></p>
            </div>
        </>
    )
}
