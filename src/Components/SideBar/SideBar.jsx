import React from 'react'
import logo from '../../assets/logo-BfNap0Pe.png'

export default function SideBar() {
    return (
        <>
            <div className="w-[260px] bg-white font-[cursive] h-screen fixed top-0 left-0">
                <div className="w-full p-3">
                    <img src={logo} alt="" />
                </div>
                <div className='flex flex-col gap-5'>
                    <button className="mainBtn"> <span><i className="fa-solid fa-utensils mx-3"></i></span>Meals</button>
                    <button className="btn bg-white"> <span><i className="fa-solid fa-utensils mx-2"></i></span>Ingredients</button>
                    <button className="btn"> <span><i className="fa-solid fa-utensils mx-2"></i></span>Area</button>
                </div>
            </div>
        </>
    )
}
