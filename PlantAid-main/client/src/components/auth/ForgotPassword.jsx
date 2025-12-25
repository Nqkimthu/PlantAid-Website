import { useState } from 'react'
import { Leaf, Mail, ArrowLeft, CheckCircle, Loader2 } from "lucide-react"
import { Link } from "react-router"
import { API_BASE } from '../../utils/api'

export default function ForgotPassword() {
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(formData) {
        const email = (formData.get('email') || '').trim()
        if (!email) { setError('Please enter your email address'); return }

        setLoading(true)
        setError('')

        try {
            const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data?.error || 'Failed to send reset email')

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
                <h2 className="mt-4 text-xl font-semibold">Check your email</h2>
                <p className="mt-2 text-sm text-gray-600 text-center max-w-xs">
                    We've sent a password reset link to your email address. Click the link to reset your password.
                </p>
                <Link to="/login" className="mt-8 text-sm text-green-600 font-medium hover:underline">
                    Back to login
                </Link>
            </>
        )
    }

    return (
        <>
            <div className="flex flex-row items-center justify-center">
                <Leaf className="text-green-600" /><span className="ml-2 text-xl font-bold">PlantAid</span>
            </div>
            <p className="mt-2 text-gray-600">Reset your password</p>

            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <form action={handleSubmit} className="mt-8 sm:max-w-none max-w-100 w-full">
                <label className="block text-sm font-medium" htmlFor="email">Email</label>
                <div className="relative">
                    <Mail className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" size={15} />
                    <input className="block w-full bg-gray-100 rounded-lg mt-1 h-9 pl-10 pr-4 text-sm transition" type="email" name="email" id="email" placeholder="your@email.com" required />
                </div>

                <p className="mt-3 text-xs text-gray-500">
                    Enter your email and we'll send you a link to reset your password.
                </p>

                <button
                    className="cursor-pointer mt-6 w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 transition text-white text-sm font-medium h-9 rounded-lg flex items-center justify-center gap-2"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 size={16} className="animate-spin" />
                            Sending...
                        </>
                    ) : (
                        'Send reset link'
                    )}
                </button>
            </form>

            <Link to="/login" className="mt-8 text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1">
                <ArrowLeft size={14} />
                Back to login
            </Link>
        </>
    )
}
