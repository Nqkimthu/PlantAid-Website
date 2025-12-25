import { Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

/**
 * Reusable Button component with consistent styling
 * 
 * Variants:
 * - primary: Green filled button (main actions)
 * - secondary: Gray filled button (cancel, dismiss)
 * - outline: Border only, transparent bg (alternative secondary)
 * - danger: Red filled button (destructive actions)
 * - danger-outline: Red border, transparent bg
 * - ghost: No bg, no border (subtle actions)
 * - white: White/light button for dark backgrounds
 * - white-outline: Outline on dark backgrounds
 * 
 * Sizes:
 * - sm: Smaller padding
 * - md: Default size
 * - lg: Larger padding
 */
export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    loading = false,
    disabled = false,
    fullWidth = false,
    className = '',
    onClick,
    link,
    type = 'button',
    ...props
}) {
    const navigate = useNavigate()

    // Base styles
    const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

    // Size styles
    const sizeStyles = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2.5 text-sm',
        lg: 'px-6 py-3 text-base'
    }

    // Variant styles
    const variantStyles = {
        primary: 'bg-green-600 hover:bg-green-700 text-white',
        secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
        outline: 'border border-gray-300 hover:bg-gray-50 text-gray-700 bg-transparent',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
        'danger-outline': 'border border-red-300 hover:bg-red-50 text-red-600 bg-transparent',
        ghost: 'hover:bg-gray-100 text-gray-600 bg-transparent',
        white: 'bg-white hover:bg-gray-100 text-gray-800',
        'white-outline': 'border border-white/50 hover:bg-white/10 text-white bg-transparent'
    }

    const combinedClassName = [
        baseStyles,
        sizeStyles[size] || sizeStyles.md,
        variantStyles[variant] || variantStyles.primary,
        fullWidth ? 'w-full' : '',
        className
    ].filter(Boolean).join(' ')

    const isDisabled = disabled || loading

    const handleClick = (e) => {
        if (link) {
            navigate(link)
        }
        if (onClick) {
            onClick(e)
        }
    }

    return (
        <button
            type={type}
            className={combinedClassName}
            onClick={handleClick}
            disabled={isDisabled}
            {...props}
        >
            {loading ? (
                <>
                    <Loader2 size={16} className="animate-spin" />
                    {children}
                </>
            ) : (
                <>
                    {Icon && iconPosition === 'left' && <Icon size={16} />}
                    {children}
                    {Icon && iconPosition === 'right' && <Icon size={16} />}
                </>
            )}
        </button>
    )
}