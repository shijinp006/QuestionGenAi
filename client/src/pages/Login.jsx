import { Lock, Mail, User2Icon } from 'lucide-react'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotes } from '../context/NotesContext'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Login = () => {
    const navigate = useNavigate()
    const { refreshUser } = useNotes()
    const query = new URLSearchParams(window.location.search)
    const urlState = query.get('state')
    const [state, setState] = React.useState(urlState || "login")

    useEffect(() => {
        if (urlState) {
            setState(urlState)
        }
    }, [urlState])

    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (state === 'register') {
            try {
                const response = await axios.post(
                    'http://localhost:5000/api/user/register',
                    {
                        name: formData.name,
                        email: formData.email,
                        password: formData.password
                    },
                    {
                        withCredentials: true, // Include credentials (cookies)
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    }
                )

                if (response.data && response.data.user) {
                    const newUser = {
                        id: response.data.user.id,
                        name: response.data.user.name,
                        email: response.data.user.email
                    }
                    localStorage.setItem('currentUser', JSON.stringify(newUser))
                    refreshUser()
                    toast.success('Registration successful! Welcome!')
                    setTimeout(() => {
                        navigate('/app')
                    }, 1000)
                }
            } catch (error) {
                if (error.response && error.response.data && error.response.data.error) {
                    toast.error(error.response.data.error)
                } else {
                    toast.error('Registration failed. Please try again.')
                }
                console.error('Registration error:', error)
            }
        } else {
            // Login logic
            try {
                // Determine role based on email (admin check)
                // const role = formData.email === 'admin@gmail.com' ? 'admin' : 'user'

                const response = await axios.post(
                    'http://localhost:5000/api/auth/login',
                    {
                        email: formData.email,
                        password: formData.password,

                    },
                    {
                        withCredentials: true, // Include credentials (cookies)
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    }
                )
                console.log(response, "res");

                if (response.data && response.data.user) {
                    const loggedInUser = {
                        id: response.data.user.id,
                        name: response.data.user.name,
                        email: response.data.user.email,
                        role: response.data.user.role
                    }
                    localStorage.setItem('currentUser', JSON.stringify(loggedInUser))
                    localStorage.setItem('users', JSON.stringify(loggedInUser))
                    refreshUser()

                    if (response.data.user.role === 'admin') {
                        toast.success('Admin login successful!')
                        setTimeout(() => {
                            navigate('/admin')
                        }, 1000)
                    } else {
                        toast.success('Login successful!')
                        setTimeout(() => {
                            navigate('/app')
                        }, 1000)
                    }
                }
            } catch (error) {
                if (error.response && error.response.data && error.response.data.error) {
                    toast.error(error.response.data.error)
                } else {
                    toast.error('Login failed. Please check your credentials.')
                }
                console.error('Login error:', error)
            }
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50'>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <form onSubmit={handleSubmit} className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white">
                <h1 className="text-gray-900 text-3xl mt-10 font-medium">{state === "login" ? "Login" : "Sign up"}</h1>
                <p className="text-gray-500 text-sm mt-2">Please {state} to continue</p>
                {state !== "login" && (
                    <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <User2Icon size={16} color='#6B7280' />
                        <input type="text" name="name" placeholder="Name" className="border-none outline-none ring-0" value={formData.name} onChange={handleChange} required />
                    </div>
                )}
                <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <Mail size={13} color='#6B7280' />
                    <input type="email" name="email" placeholder="Email id" className="border-none outline-none ring-0" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <Lock size={13} color='#6B7280' />
                    <input type="password" name="password" placeholder="Password" className="border-none outline-none ring-0" value={formData.password} onChange={handleChange} required />
                </div>

                <button type="submit" className="mt-4 w-full h-11 rounded-full text-white bg-green-500 hover:opacity-90 transition-opacity">
                    {state === "login" ? "Login" : "Sign up"}
                </button>
                <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-500 text-sm mt-3 mb-11">{state === "login" ? "Don't have an account?" : "Already have an account?"} <a href="#" className="text-green-500 hover:underline">click here</a></p>
            </form>
        </div>
    )
}

export default Login