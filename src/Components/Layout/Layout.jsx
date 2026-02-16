import React from 'react'
import SideBar from '../SideBar/SideBar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <>
            <div className="flex">
                <SideBar />
                <div className="flex-1 ml-[260px]">
                    <Outlet />
                </div>
            </div>
            <Footer />
        </>
    )
}