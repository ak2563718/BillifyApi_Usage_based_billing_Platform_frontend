import { userLogin } from '@/redux/Action/userAction';
import { clearmessage } from '@/redux/Slice/userSlice';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'
export default function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { loading, error, message } = useSelector((state)=>state.user)
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [show, setShow] = useState(false) 

    useEffect(()=>{
        dispatch(clearmessage())
    },[])

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', formData);
        dispatch(userLogin(formData))
  };

  useEffect(()=>{
    if(message){
       navigate('/')
       dispatch(clearmessage())
       toast.success("Logged in!", {
        position: "top-right",
        autoClose: 3000,
        });
    }
  },[message])
  console.log(message)
  console.log(error)
  useEffect(()=>{
      if(error){
        toast.error(`${error}`);
    }
  },[error])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-6">
      
      <div className="w-full max-w-md mb-20">
        
        {/* Glass Card */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">

          <div className="mb-6 text-center">
            <h1 className="text-white text-2xl font-semibold mb-2">
              Welcome Back 👋
            </h1>
            <p className="text-gray-300 text-sm">
              Login to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-gray-200 text-sm mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-md bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            {/* Password */}
            <div>
                <label className="block text-gray-200 text-sm mb-1">
                    Password
                </label>

                {/* Wrapper */}
                <div className="relative">
                    <input
                    type={show ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 pr-10 rounded-md bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    />

                    {/* Eye Icon */}
                    <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
                    >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
                </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium hover:scale-[1.02] transition-transform"
            >
              Sign In
            </button>

          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-gray-300">
            Don't have an account?{" "}
            <Link to='/signup' className="text-pink-400 hover:underline">
              Sign up
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}