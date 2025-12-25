import { Loader2 } from 'lucide-react'

/**
 * LoadingSpinner - Consistent loading UI component
 * Can be used inline, as page loader, or as overlay
 */
export default function LoadingSpinner({
    size = 'md',
    text = 'Loading...',
    fullPage = false,
    className = ''
}) {
    const sizes = {
        sm: { icon: 16, text: 'text-xs' },
        md: { icon: 24, text: 'text-sm' },
        lg: { icon: 40, text: 'text-base' },
        xl: { icon: 64, text: 'text-lg' },
    }

    const { icon: iconSize, text: textSize } = sizes[size] || sizes.md

    const spinner = (
        <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
            <Loader2 size={iconSize} className="text-green-600 animate-spin" />
            {text && <p className={`text-gray-600 ${textSize}`}>{text}</p>}
        </div>
    )

    if (fullPage) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                {spinner}
            </div>
        )
    }

    return spinner
}

/**
 * Inline loading text with spinner for buttons
 */
export function InlineLoader({ text = 'Loading...' }) {
    return (
        <span className="flex items-center gap-2">
            <Loader2 size={16} className="animate-spin" />
            {text}
        </span>
    )
}
