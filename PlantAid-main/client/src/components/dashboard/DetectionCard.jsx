import { useState } from 'react'
import { Eye, Trash2 } from 'lucide-react'

export default function DetectionCard({ name, intensity, date, image, percent, diagnosis, onViewClick, onRemoveClick }) {
    const [isHovered, setIsHovered] = useState(false)

    // Determine severity badge color
    const getSeverityColor = () => {
        if (intensity === 'No severity') return 'bg-gray-100 text-gray-600'
        if (intensity === 'Low') return 'bg-emerald-100 text-emerald-700'
        if (intensity === 'Medium') return 'bg-amber-100 text-amber-700'
        if (intensity === 'High') return 'bg-red-100 text-red-700'
        return 'bg-gray-100 text-gray-600' // Default
    }

    function handleViewClick(e) {
        e.stopPropagation()
        if (onViewClick) onViewClick(diagnosis)
    }

    function handleRemoveClick(e) {
        e.stopPropagation()
        // UI only for now - will implement later
        if (onRemoveClick) onRemoveClick(diagnosis)
    }

    return (
        <div
            className="relative overflow-hidden border border-gray-200 rounded-xl bg-white hover:shadow-xl transition-all flex sm:flex-col flex-row cursor-pointer h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleViewClick}
        >
            {/* Hover Overlay with Actions */}
            <div
                className={`absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2 z-10 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <button
                    onClick={handleViewClick}
                    className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-100 text-gray-800 font-medium rounded-lg shadow-lg transition cursor-pointer"
                >
                    <Eye size={16} />
                    View
                </button>
                <button
                    onClick={handleRemoveClick}
                    className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white text-red-600 font-medium rounded-lg shadow-lg transition cursor-pointer"
                >
                    <Trash2 size={16} />
                    Remove
                </button>
            </div>

            <img className="sm:h-40 sm:w-full w-28 shrink-0 object-cover sm:border-b sm:border-r-0 border-r border-gray-200" src={image} alt="plant" />
            <div className="p-4 grow flex flex-col"> { /* Detection information */}
                <div className="flex flex-row justify-between items-start gap-2 font-medium">
                    <p className="sm:text-lg text-sm line-clamp-2 flex-1 min-w-0 sm:min-h-[3.5rem] min-h-[2.5rem]">{name}</p>
                    <p className={`px-2 py-1 rounded-md text-xs whitespace-nowrap shrink-0 ${getSeverityColor()}`}>{intensity}</p>
                </div>
                <p className="mt-1 sm:text-sm text-xs text-gray-600">{date}</p>
                <div className="mt-auto pt-4 flex flex-row justify-between items-center">
                    <p className="text-sm text-gray-600">Confidence</p>
                    <p className="font-medium">{percent}</p>
                </div>
            </div>
        </div>
    )
}