import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/contact'
import MyProfile from './pages/MyProfile'
import MyAppointments from './pages/MyAppointments'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Logout from './pages/Logout'
import Footer from './pages/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const router=createBrowserRouter([
  {
    path:'/',
    element:<div>
      <Navbar/>
      <Home/>
      <Footer/>
    </div>
  },{
    path:'/doctors',
    element:<div>
      <Navbar/>
      <Doctors/>
      <Footer/>
    </div>
  },{
    path:'/doctors/:speciality',
    element:<div>
      <Navbar/>
      <Doctors/>
      <Footer/>
    </div>
  },{
    path:'/login',
    element:<div>
      <Navbar/>
      <Login/>
      <Footer/>
    </div>
  },{
    path:'/logout',
    element:<div>
      <Navbar/>
      <Logout/>
      <Footer/>
    </div>
  }
  ,{
    path:'/about',
    element:<div>
      <Navbar/>
      <About/>
      <Footer/>
    </div>
  },{
    path:'/contact',
    element:<div>
      <Navbar/>
      <Contact/>
      <Footer/>
    </div>
  },{
    path:'/my-profile',
    element:<div>
      <Navbar/>
      <MyProfile/>
      <Footer/>
    </div>
  },{
    path:'/my-appointments',
    element:<div>
      <Navbar/>
      <MyAppointments/>
      <Footer/>
    </div>
  },{
    path:'/appointment/:docId',
    element:<div>
      <Navbar/>
      <Appointment/>
      <Footer/>
    </div>
  }
])
const App = () => {
  return (
    <div>
      <ToastContainer/>
      <RouterProvider router={router} />
    </div>
  )
}

export default App