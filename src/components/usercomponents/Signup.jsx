import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector,useDispatch } from 'react-redux';
import { userSignup } from '@/redux/Action/userAction';
import { clearmessage } from '@/redux/Slice/userSlice';
import { toast } from 'react-toastify';
import { EyeOff,Eye } from 'lucide-react';
export default function Signup() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  const { loading, message, error } = useSelector((state)=>state.user)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'consumer'
  });
  useEffect(()=>{
    dispatch(clearmessage())
  },[])

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    try {
      await dispatch(userSignup(formData))
    } catch (error) {
      console.log(error)
    }  
  };

  useEffect(()=>{
    if(message){
      navigate('/login')
      dispatch(clearmessage())
      toast.success(`${message}`, {
            position: "top-right",
            autoClose: 3000,
            });
    }
    if(error){
      toast.error(`${error}`)
    }
  },[message,error])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-6 ">
      <div className="w-full max-w-md">
        
        {/* Glass Card */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">

          <div className="mb-6 text-center">
            <h1 className="text-white text-2xl font-semibold mb-2">
              Create Account 🚀
            </h1>
            <p className="text-gray-300 text-sm">
              Start managing your API platform
            </p>
          </div>
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "consumer" })}
              className={`w-1/2 py-2 rounded-lg font-medium transition-all duration-200 
              ${
                formData.role === "consumer"
                  ? "bg-pink-500 text-white shadow-lg scale-105"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              User
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "apiowner" })}
              className={`w-1/2 py-2 rounded-lg font-medium transition-all duration-200 
              ${
                formData.role === "apiowner"
                  ? "bg-purple-500 text-white shadow-lg scale-105"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              API Owner
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input */}
            {[
              { label: "Full Name", name: "name", type: "text" },
              { label: "Email", name: "email", type: "email" },
              { label: "Password", name: "password", type: `${show ? 'text':'password'}` },
              { label: "Confirm Password", name: "confirmPassword", type:`${show ? 'text':'password'}` }
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-gray-200 text-sm mb-1">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-md bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                />
              </div>
            ))}
            {/* Eye Icon */}
                    <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-10 top-97 -translate-y-1/2 text-gray-300 hover:text-white"
                    >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                    <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-10 top-117 -translate-y-1/2 text-gray-300 hover:text-white"
                    >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium hover:scale-[1.02] transition-transform"
            >
              Create Account
            </button>

          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-gray-300">
            Already have an account?{" "}
            <Link to='/login' className="text-pink-400 hover:underline">
              Sign in
            </Link>
          </div>
        </div>

        {/* Terms */}
        <p className="text-center text-xs text-gray-400 mt-4">
          By signing up, you agree to our{" "}
          <span className="text-pink-400">Terms</span> and{" "}
          <span className="text-pink-400">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}