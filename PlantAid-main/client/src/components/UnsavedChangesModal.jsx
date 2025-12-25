import { useEffect } from 'react'
import { X } from 'lucide-react'
import Button from './common/Button'

/**
 * UnsavedChangesModal - Warning modal when user tries to close with unsaved changes
 */
export default function UnsavedChangesModal({ isOpen, onDiscard, onCancel, onSave, isSaving }) {
    // Handle Escape key to cancel
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                onCancel()
            }
        }

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown)
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onCancel])

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-[60] p-4"
            onClick={onCancel}
        >
            <div
                className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base sm:text-lg font-semibold text-gray-800">Unsaved Changes</h2>
                    <button
                        onClick={onCancel}
                        className="p-1 text-gray-400 hover:text-gray-600 transition cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                    You have unsaved changes. Do you want to save them before closing?
                </p>
                <div className="flex gap-3 justify-end">
                    <Button variant="secondary" onClick={onDiscard}>
                        Discard
                    </Button>
                    <Button variant="outline" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button variant="primary" loading={isSaving} onClick={onSave}>
                        {isSaving ? 'Saving...' : 'Save'}
                    </Button>
                </div>
            </div>
        </div>
    )
}
