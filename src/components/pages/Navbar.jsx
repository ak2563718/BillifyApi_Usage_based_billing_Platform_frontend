import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom'
import { User } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from '../ui/dropdown-menu'
import { userAuthenticated, userLogout } from '@/redux/Action/userAction';
import { toast } from 'react-toastify';
import { clearmessage } from '@/redux/Slice/userSlice';

function Navbar() {
  const dispatch = useDispatch()
  const {islogin, loading, message, error, user } = useSelector((state)=>state.user)

    useEffect(()=>{
      dispatch(userAuthenticated())
  },[])
  
  console.log('islogin is working',islogin)
 
  const dashboardRoute = {
  consumer: "/userdashboard",
  apiowner: "/apiowner",
  admin: "/admin"
};

 console.log('user role is ',user,dashboardRoute[user?.role])
 
  return (
    <div className=' bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-white flex flex-col'>
         {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-lg font-semibold tracking-wide">
            ⚡ BillifyAPI
          </div>

          <nav className="flex gap-6 text-sm text-gray-300">
            <NavLink to='/' className="hover:text-white transition">Home</NavLink>
            <NavLink to='/api' className="hover:text-white transition">View-Api</NavLink>
            {!islogin ? (
              <NavLink to="/login" className="hover:text-white transition">
                Sign In
              </NavLink>
            ) : (
              <DropdownMenu>
                
                {/* Trigger */}
                <DropdownMenuTrigger className="hover:text-white transition outline-none">
                   <User className="w-4 h-4" />
                </DropdownMenuTrigger>

                {/* Dropdown Content */}
                <DropdownMenuContent className="w-40">
                  
                  <DropdownMenuItem asChild>
                    <NavLink to={dashboardRoute[user.role] || '/'}>Dashboard</NavLink>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => {
                      try {
                        dispatch(userLogout())
                        toast.success('user logout successfully')
                      } catch (error) {
                        console.log(error)
                      }
                    }}
                    className="cursor-pointer"
                  >
                    Logout
                  </DropdownMenuItem>

                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>
        </div>
      </header>
    </div>
  )
}

export default Navbar