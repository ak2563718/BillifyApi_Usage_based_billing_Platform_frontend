import React, { useEffect } from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import LandingPage from './components/pages/LandingPage'
import ViewApiPage from './components/pages/ViewApiPage'
import ViewApi from './components/pages/ViewApi'
import Layout from './components/pages/Layout'
import Dashboard from './components/apiownerdashboard/Dashboard'
import Signup from './components/usercomponents/Signup'
import Login from './components/usercomponents/Login'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import Test from './components/pages/Test'
import User from './components/userdashboard/User'
import Payment from './components/userdashboard/Payment'
import Admin from './components/admindashboard/Admin'

function App() {

  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
      <Route path='' element={<Layout/>}>
        <Route path='' element={<LandingPage/>}/>
        <Route path='/viewapi' element={<ViewApiPage/>}/>
        <Route path ='/api' element ={<ViewApi/>}/>
        <Route path ='/signup' element={<Signup/>}/>
        <Route path ='/login' element ={<Login/>}/>
        <Route path ='/test' element={<Test/>}/>
        <Route path ='/userdashboard' element={<User/>}></Route>
      <Route path = '/ApiOwner' element={<Dashboard/>}/>
      <Route path ='/admin' element={<Admin/>}/>
      </Route>
      
      <Route path='/payment' element ={<Payment/>}/>
      </>
    )
  )
  return (
    <>
    <RouterProvider router={router}/>
    <ToastContainer/>
    </>
  )
}

export default App