import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
    <Navbar/>
    <main className="bg-dark text-white min-vh-100">
        <Outlet />
    </main>
    
    </>
  )
}
