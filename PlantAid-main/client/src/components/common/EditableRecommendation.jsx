import { useState, useRef, useEffect } from 'react'
import { Pencil, Check, X } from 'lucide-react'

/**
 * EditableRecommendation - A single recommendation item that can be edited inline
 * Shows edit icon on hover, switches to edit mode on click
 */
export default function EditableRecommendation({ value, onChange, index }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editValue, setEditValue] = useState(value)
    const inputRef = useRef(null)

    useEffect(() => {
        setEditValue(value)
    }, [value])

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus()
            inputRef.current.select()
        }
    }, [isEditing])

    function startEdit() {
        setEditValue(value)
        setIsEditing(true)
    }

    function saveEdit() {
        if (editValue.trim() !== value) {
            onChange(index, editValue.trim())
        }
        setIsEditing(false)
    }

    function cancelEdit() {
        setEditValue(value)
        setIsEditing(false)
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            e.preventDefault()
            saveEdit()
        } else if (e.key === 'Escape') {
            cancelEdit()
        }
    }

    if (isEditing) {
        return (
            <li className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                </span>
                <input
                    ref={inputRef}
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={saveEdit}
                    className="flex-1 px-2 py-1 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-700"
                />
                <button
                    onClick={saveEdit}
                    onMouseDown={(e) => e.preventDefault()}
                    className="p-1 text-green-600 hover:text-green-800 transition cursor-pointer"
                    title="Save"
                >
                    <Check size={16} />
                </button>
                <button
                    onClick={cancelEdit}
                    onMouseDown={(e) => e.preventDefault()}
                    className="p-1 text-gray-400 hover:text-gray-600 transition cursor-pointer"
                    title="Cancel"
                >
                    <X size={16} />
                </button>
            </li>
        )
    }

    return (
        <li className="group flex items-start gap-3 p-3 bg-green-50 rounded-lg">
            <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
            </span>
            <p className="flex-1 text-gray-700">{value}</p>
            <button
                onClick={startEdit}
                className="p-1 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-green-600 transition cursor-pointer"
                title="Edit recommendation"
            >
                <Pencil size={16} />
            </button>
        </li>
    )
}
