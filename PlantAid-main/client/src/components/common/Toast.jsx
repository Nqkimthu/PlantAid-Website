import { useEffect, useState } from 'react'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react'

const TOAST_TYPES = {
    success: {
        icon: CheckCircle,
        bgColor: 'bg-emerald-50',
        borderColor: 'border-emerald-300',
        iconColor: 'text-emerald-600',
        textColor: 'text-emerald-900'
    },
    error: {
        icon: AlertCircle,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-300',
        iconColor: 'text-red-600',
        textColor: 'text-red-900'
    },
    warning: {
        icon: AlertTriangle,
        bgColor: 'bg-amber-50',
        borderColor: 'border-amber-300',
        iconColor: 'text-amber-600',
        textColor: 'text-amber-900'
    },
    info: {
        icon: Info,
        bgColor: 'bg-sky-50',
        borderColor: 'border-sky-300',
        iconColor: 'text-sky-600',
        textColor: 'text-sky-900'
    }
}

export default function Toast({ message, type = 'info', onClose, duration = 4000 }) {
    const config = TOAST_TYPES[type] || TOAST_TYPES.info
    const Icon = config.icon

    useEffect(() => {
        if (duration > 0) {
            const timer = setTimeout(() => {
                onClose()
            }, duration)
            return () => clearTimeout(timer)
        }
    }, [duration, onClose])

    return (
        <div className={`fixed sm:top-24 sm:right-4 sm:left-auto bottom-4 left-4 right-4 sm:bottom-auto z-50 sm:max-w-sm sm:w-full animate-slide-in`}>
            <div className={`${config.bgColor} ${config.borderColor} border rounded-lg shadow-lg p-4 flex items-start gap-3`}>
                <Icon size={20} className={`${config.iconColor} flex-shrink-0 mt-0.5`} />
                <p className={`${config.textColor} text-sm flex-1`}>{message}</p>
                <button
                    onClick={onClose}
                    className={`${config.iconColor} hover:opacity-70 transition flex-shrink-0 cursor-pointer`}
                >
                    <X size={18} />
                </button>
            </div>
        </div>
    )
}

// Custom hook for managing toast state
export function useToast() {
    const [toast, setToast] = useState(null)

    const showToast = (message, type = 'info') => {
        setToast({ message, type })
    }

    const hideToast = () => {
        setToast(null)
    }

    return { toast, showToast, hideToast }
}
