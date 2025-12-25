import { useState, useRef, useEffect } from 'react'
import { X, Upload, Image as ImageIcon } from 'lucide-react'
import Button from './common/Button'

export default function UploadImageModal({ isOpen, onClose, onUpload }) {
    const [dragActive, setDragActive] = useState(false)
    const [selectedImage, setSelectedImage] = useState(null)
    const [preview, setPreview] = useState(null)
    const [error, setError] = useState(null)
    const fileInputRef = useRef(null)

    // Handle Escape key to close modal
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                handleClose()
            }
        }

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown)
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    function handleDrag(e) {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }

    function handleDrop(e) {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        const files = e.dataTransfer.files
        if (files && files[0]) {
            handleFile(files[0])
        }
    }

    function handleFileInput(e) {
        const files = e.target.files
        if (files && files[0]) {
            handleFile(files[0])
        }
    }

    function handleFile(file) {
        // Clear previous error
        setError(null)

        // Validate that it's an image
        if (!file.type.startsWith('image/')) {
            setError('Please upload an image file (PNG, JPG, JPEG, or GIF)')
            return
        }

        setSelectedImage(file)

        // Create preview
        const reader = new FileReader()
        reader.onloadend = () => {
            setPreview(reader.result)
        }
        reader.readAsDataURL(file)
    }

    function handleUploadClick() {
        if (selectedImage) {
            onUpload(selectedImage)
            handleClose()
        }
    }

    function handleClose() {
        setSelectedImage(null)
        setPreview(null)
        setDragActive(false)
        setError(null)
        onClose()
    }

    function openFileDialog() {
        fileInputRef.current?.click()
    }

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
            onClick={handleClose}
        >
            <div
                className="bg-white rounded-xl shadow-xl max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-base sm:text-lg font-semibold text-gray-800">Upload Image for Detection</h2>
                    <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 transition cursor-pointer">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Upload Area */}
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={openFileDialog}
                        className={`border-2 border-dashed rounded-lg p-6 sm:p-8 text-center cursor-pointer transition-colors ${dragActive
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
                            }`}
                    >
                        {preview ? (
                            <div className="space-y-4">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="max-h-48 mx-auto rounded-lg object-contain"
                                />
                                <p className="text-sm text-gray-600 truncate" title={selectedImage?.name}>{selectedImage?.name}</p>
                                <p className="text-xs text-gray-500">Click to change image</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <Upload size={40} className="mx-auto text-gray-400" />
                                <div>
                                    <p className="text-gray-700 font-medium">
                                        Click to browse or drag and drop
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        PNG, JPG, JPEG, GIF up to 10MB
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="mt-3 text-red-600 text-sm font-medium flex items-center gap-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileInput}
                        className="hidden"
                    />
                </div>
                {/* Footer */}
                <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleUploadClick}
                        disabled={!selectedImage}
                    >
                        Upload & Detect
                    </Button>
                </div>
            </div>
        </div>
    )
}
