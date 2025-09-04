import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const Layout = () => {
   return (
      <div className="h-screen w-full flex flex-col">
         <Header />
         <main className="flex-1">
            <Outlet />
         </main>
      </div>
   )
}

export default Layout
