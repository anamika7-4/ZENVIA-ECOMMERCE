import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomeLayout from './Layout/HomeLayout'
import Shops from './pages/Shops'
import Categories from './pages/Categories'
import Blogs from './pages/Blogs'
import About from './pages/About'
import Help from './pages/Help'
import Header from './components/Header'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'
import Contactus from './pages/Contactus'
import Cart from "./pages/Cart"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route path="/" element={<Shops/>} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path ="/contactus" element={<Contactus/>}/>
          <Route path="/cart" element={<Cart />} />

        </Route>
      </Routes>
    </div>
  )
}

export default App


