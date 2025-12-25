import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Leaf, Lock, CheckCircle, Loader2 } from "lucide-react"
import { Link } from "react-router"
import { API_BASE } from '../../utils/api'

export default function ResetPassword() {
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    // Get access token from URL (Supabase sends it as hash params or query params)
    const accessToken = searchParams.get('access_token')

    useEffect(() => {
        // Check for token in hash (Supabase sometimes sends it there)
        if (!accessToken && window.location.hash) {
            const hashParams = new URLSearchParams(window.location.hash.substring(1))
            const hashToken = hashParams.get('access_token')
            if (hashToken) {
                // Redirect to query param version for cleaner URL
                navigate(`/reset-password?access_token=${hashToken}`, { replace: true })
            }
        }
    }, [accessToken, navigate])

    async function handleSubmit(formData) {
        const password = (formData.get('password') || '').trim()
        const confirmPassword = (formData.get('confirm-password') || '').trim()

        if (!password || !confirmPassword) {
            setError('Please fill in all fields')
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        if (!accessToken) {
            setError('Invalid or expired reset link. Please request a new one.')
            return
        }

        setLoading(true)
        setError('')

        try {
            const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accessToken, password })
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data?.error || 'Failed to reset password')

            setSuccess(true)
        } catch (e) {
            setError(e.message)
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <>
                <div className="flex flex-row items-center justify-center">
                    <CheckCircle className="text-green-600" size={48} />
                </div>
                <h2 className="mt-4 text-xl font-semibold">Password reset successful</h2>
                <p className="mt-2 text-sm text-gray-600 text-center max-w-xs">
                    Your password has been updated. You can now log in with your new password.
                </p>
                <Link
                    to="/login"
                    className="mt-8 w-full max-w-xs bg-green-600 hover:bg-green-700 transition text-white text-sm font-medium h-9 rounded-lg flex items-center justify-center"
                >
                    Go to login
                </Link>
            </>
        )
    }

    return (
        <>
            <div className="flex flex-row items-center justify-center">
                <Leaf className="text-green-600" /><span className="ml-2 text-xl font-bold">PlantAid</span>
            </div>
            <p className="mt-2 text-gray-600">Create a new password</p>

            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <form action={handleSubmit} className="mt-8 sm:max-w-none max-w-100 w-full">
                <label className="block text-sm font-medium" htmlFor="password">New Password</label>
                <div className="relative">
                    <Lock className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" size={15} />
                    <input className="block w-full bg-gray-100 rounded-lg mt-1 h-9 pl-10 pr-4 text-sm transition" type="password" name="password" id="password" placeholder="••••••••" required />
                </div>

                <label className="block text-sm font-medium mt-4" htmlFor="confirm-password">Confirm New Password</label>
                <div className="relative">
                    <Lock className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" size={15} />
                    <input className="block w-full bg-gray-100 rounded-lg mt-1 h-9 pl-10 pr-4 text-sm transition" type="password" name="confirm-password" id="confirm-password" placeholder="••••••••" required />
                </div>

                <button
                    className="cursor-pointer mt-8 w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 transition text-white text-sm font-medium h-9 rounded-lg flex items-center justify-center gap-2"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 size={16} className="animate-spin" />
                            Resetting...
                        </>
                    ) : (
                        'Reset password'
                    )}
                </button>
            </form>
        </>
    )
}
