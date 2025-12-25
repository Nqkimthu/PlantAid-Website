import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { AlertTriangle } from 'lucide-react'
import Button from './common/Button'

export default function SessionExpiredModal() {
    const { sessionExpired, clearExpiredNotification } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (sessionExpired) {
            // Auto-clear notification after showing
            const timer = setTimeout(() => {
                clearExpiredNotification()
            }, 5000)
            return () => clearTimeout(timer)
        }
    }, [sessionExpired, clearExpiredNotification])

    const handleLogin = () => {
        clearExpiredNotification()
        navigate('/login')
    }

    const handleDismiss = () => {
        clearExpiredNotification()
    }

    if (!sessionExpired) return null

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="text-amber-600" size={20} />
                    <h2 className="text-base sm:text-lg font-semibold">Session Expired</h2>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                    Your session has expired for security reasons. Please log in again to continue using PlantAid.
                </p>
                <div className="flex gap-3 justify-end">
                    <Button variant="secondary" onClick={handleDismiss}>
                        Dismiss
                    </Button>
                    <Button variant="primary" onClick={handleLogin}>
                        Log In
                    </Button>
                </div>
            </div>
        </div>
    )
}
