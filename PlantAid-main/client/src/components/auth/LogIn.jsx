import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Leaf, Mail, Lock, Loader2 } from "lucide-react"
import { Link } from "react-router"
import { useAuth } from '../../contexts/AuthContext'
import { API_BASE } from '../../utils/api'

export default function LogIn() {
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { login, user, session } = useAuth()

    // Redirect if already logged in
    useEffect(() => {
        if (user && session) {
            navigate('/', { replace: true })
        }
    }, [user, session, navigate])

    async function handleLogin(formData) {
        const email = (formData.get('email') || '').trim()
        const password = (formData.get('password') || '').trim()
        if (!email || !password) { setError('Please enter both email and password'); return }

        setLoading(true)

        try {
            const res = await fetch(`${API_BASE}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })

            let data = null
            try {
                data = await res.json()
            } catch (jsonErr) {
                throw new Error('Unable to connect to server. Please check your internet connection')
            }
            if (!res.ok || !data || !data.user || !data.session) throw new Error(data?.error || 'Unable to log in. Please check your credentials')

            // Use AuthContext login to update global state
            login(data.user, data.session)
            navigate('/')
        } catch (e) {
            setError(e.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="flex flex-row items-center justify-center">
                <Leaf className="text-green-600" /><span className="ml-2 text-xl font-bold">PlantAid</span>
            </div>
            <p className="mt-2 text-gray-600">Log in to your account</p>

            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <form action={handleLogin} className="mt-8 sm:max-w-none max-w-100 w-full">
                <label className="block text-sm font-medium" htmlFor="email">Email</label>
                <div className="relative">
                    <Mail className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" size={15} />
                    <input className="block w-full bg-gray-100 rounded-lg mt-1 h-9 pl-10 pr-4 text-sm transition" type="email" name="email" id="email" placeholder="your@email.com" required />
                </div>

                <label className="block text-sm font-medium mt-4" htmlFor="password">Password</label>
                <div className="relative">
                    <Lock className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" size={15} />
                    <input className="block w-full bg-gray-100 rounded-lg mt-1 h-9 pl-10 pr-4 text-sm transition" type="password" name="password" id="password" placeholder="••••••••" required />
                </div>

                <div className="flex justify-end mt-2">
                    <Link to="/forgot-password" className="text-sm font-medium text-green-600 hover:underline">Forgot password?</Link>
                </div>

                <button
                    disabled={loading}
                    className="cursor-pointer mt-6 w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 transition text-white text-sm font-medium h-9 rounded-lg flex items-center justify-center gap-2"
                    type="submit"
                >
                    {loading ? (
                        <>
                            <Loader2 size={16} className="animate-spin" />
                            Logging in...
                        </>
                    ) : (
                        'Log in'
                    )}
                </button>
            </form>
            <p className="text-sm mt-8">Don't have an account? <Link to="/signup" className="text-sm text-green-600 font-medium hover:underline">Sign up now</Link></p>
        </>
    )
}