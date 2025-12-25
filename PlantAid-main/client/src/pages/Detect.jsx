import { useState, useEffect, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Toast, { useToast } from '../components/common/Toast'
import Button from '../components/common/Button'
import { Upload, Loader2, ArrowLeft, Save, Trash2, X, AlertTriangle, CheckCircle, AlertCircle, Eye, Stethoscope, ShieldCheck } from 'lucide-react'
import { API_BASE } from '../utils/api'

export default function Detect() {
    const location = useLocation()
    const navigate = useNavigate()
    const [uploadedImage, setUploadedImage] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const [result, setResult] = useState(null)
    const [dragActive, setDragActive] = useState(false)
    const [isSaved, setIsSaved] = useState(false)
    const [showDiscardModal, setShowDiscardModal] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [uploadError, setUploadError] = useState(null)
    const [activeInfoTab, setActiveInfoTab] = useState('symptoms')
    const [note, setNote] = useState('')
    const { toast, showToast, hideToast } = useToast()
    const fileInputRef = useRef(null)
    const hasProcessedRef = useRef(false) // Track if image has been processed
    const base64ImageRef = useRef(null) // Store base64 image for saving



    // Restore state from sessionStorage on mount
    useEffect(() => {
        const savedState = sessionStorage.getItem('detectState')
        if (savedState) {
            try {
                const { imagePreview, result } = JSON.parse(savedState)
                setImagePreview(imagePreview)
                setResult(result)
                setUploadedImage({ name: 'Restored Image' }) // Dummy file object
                setIsProcessing(false) // Ensure not processing when restoring
                hasProcessedRef.current = true // Mark as already processed
            } catch (error) {
                console.error('Failed to restore state:', error)
            }
        }
    }, [])

    // Save state to sessionStorage when result changes
    useEffect(() => {
        if (result && imagePreview) {
            sessionStorage.setItem('detectState', JSON.stringify({
                imagePreview,
                result
            }))
        }
    }, [result, imagePreview])

    useEffect(() => {
        // Check if image was passed from Dashboard
        if (location.state?.imageFile && !hasProcessedRef.current) {
            // Clear any existing state
            sessionStorage.removeItem('detectState')
            hasProcessedRef.current = false // Reset processing flag
            handleImageUpload(location.state.imageFile)
        }
    }, [location.state])

    // Clear state when navigating away from Detect page
    useEffect(() => {
        return () => {
            // Cleanup function runs when component unmounts
            sessionStorage.removeItem('detectState')
        }
    }, [])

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
        // Clear any previous error
        setUploadError(null)

        // Validate that it's an image
        if (!file.type.startsWith('image/')) {
            setUploadError('Please upload an image file (PNG, JPG, JPEG, or GIF)')
            return
        }
        // Reset processing flag for new upload
        hasProcessedRef.current = false
        handleImageUpload(file)
    }

    function openFileDialog() {
        fileInputRef.current?.click()
    }

    async function handleImageUpload(imageFile) {
        // Prevent duplicate processing
        if (hasProcessedRef.current) {
            return
        }

        setUploadedImage(imageFile)

        // Create preview
        const reader = new FileReader()
        reader.onloadend = () => {
            setImagePreview(reader.result)
        }
        reader.readAsDataURL(imageFile)

        // Start processing
        setIsProcessing(true)
        hasProcessedRef.current = true // Mark as processing

        try {
            // Upload image to get URL (using base64 for now)
            const base64Image = await new Promise((resolve) => {
                const reader = new FileReader()
                reader.onloadend = () => resolve(reader.result)
                reader.readAsDataURL(imageFile)
            })

            // Call API
            const response = await fetch(`${API_BASE}/api/diagnose`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ imageUrl: base64Image })
            })

            const data = await response.json()

            if (data.success) {
                setResult(data.data)
                base64ImageRef.current = base64Image // Store for later saving
            } else {
                showToast('Error: ' + (data.error?.message || 'Failed to analyze image'), 'error')
                setResult(null)
            }
        } catch (error) {
            console.error('Error analyzing image:', error)
            showToast('Failed to analyze image. Please try again.', 'error')
            setResult(null)
        } finally {
            setIsProcessing(false)
        }
    }

    function handleNewDetection() {
        setUploadedImage(null)
        setImagePreview(null)
        setIsProcessing(false)
        setResult(null)
        setIsSaved(false)
        setActiveInfoTab('symptoms')
        setNote('')
        base64ImageRef.current = null
        // Clear saved state and reset processing flag
        sessionStorage.removeItem('detectState')
        hasProcessedRef.current = false
    }

    async function handleSave() {
        if (!result || !base64ImageRef.current) {
            showToast('No diagnosis to save', 'warning')
            return
        }

        setIsSaving(true)
        try {
            const user = JSON.parse(localStorage.getItem('user'))
            if (!user?.id) {
                showToast('Please log in to save diagnosis', 'warning')
                return
            }

            const saveResponse = await fetch(`${API_BASE}/api/diagnose/save`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id,
                    imageUrl: base64ImageRef.current,
                    diagnosis: result.diagnosis,
                    symptoms: result.symptoms,
                    treatment: result.treatment,
                    prevention: result.prevention,
                    hasLeaf: result.hasLeaf,
                    message: result.message,
                    metadata: result.metadata,
                    note: note,
                })
            })

            const saveData = await saveResponse.json()
            if (saveData.success) {
                setIsSaved(true)
                showToast('Diagnosis saved successfully!', 'success')
            } else {
                showToast('Failed to save diagnosis', 'error')
            }
        } catch (error) {
            console.error('Failed to save diagnosis:', error)
            showToast('Failed to save diagnosis. Please try again.', 'error')
        } finally {
            setIsSaving(false)
        }
    }

    function handleDiscard() {
        setShowDiscardModal(true)
    }

    function confirmDiscard() {
        handleNewDetection()
        setShowDiscardModal(false)
        navigate('/')
    }

    function cancelDiscard() {
        setShowDiscardModal(false)
    }

    // Handle Escape key for discard modal
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === 'Escape' && showDiscardModal) {
                cancelDiscard()
            }
        }

        if (showDiscardModal) {
            document.addEventListener('keydown', handleKeyDown)
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [showDiscardModal])

    function handleBackToDashboard() {
        // If there's a result that hasn't been saved, show confirmation
        if (result && !isSaved) {
            setShowDiscardModal(true)
        } else {
            navigate('/')
        }
    }

    return (
        <>
            <Header />
            <main className="bg-gray-50 pt-24 pb-16 min-h-screen">
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto">
                    {/* Back button */}
                    <button
                        onClick={handleBackToDashboard}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition cursor-pointer"
                    >
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </button>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
                        <h1 className="text-2xl sm:text-4xl font-medium">Plant Disease Detection</h1>

                        {/* Save and Discard buttons - show only when there's a result */}
                        {result && !isProcessing && (
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSave}
                                    disabled={isSaved || isSaving}
                                    className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition ${isSaved
                                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                        : 'bg-green-600 hover:bg-green-700 text-white cursor-pointer'
                                        }`}
                                >
                                    <Save size={16} />
                                    <span className="hidden sm:inline">{isSaving ? 'Saving...' : isSaved ? 'Saved' : 'Save'}</span>
                                    <span className="sm:hidden">{isSaving ? '...' : isSaved ? '✓' : 'Save'}</span>
                                </button>
                                <button
                                    onClick={handleDiscard}
                                    className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm sm:text-base font-medium transition cursor-pointer"
                                >
                                    <Trash2 size={16} />
                                    <span className="hidden sm:inline">Discard</span>
                                </button>
                            </div>
                        )}
                    </div>
                    <p className="mt-2 text-sm sm:text-base text-gray-600">Upload an image to detect plant diseases</p>

                    {/* No image uploaded yet */}
                    {!uploadedImage && !isProcessing && (
                        <div className="mt-8">
                            <div
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={openFileDialog}
                                className={`bg-white rounded-xl p-8 sm:p-16 text-center cursor-pointer transition-colors ${dragActive
                                    ? 'border-2 border-green-500 bg-green-50'
                                    : 'border-2 border-dashed border-gray-300 hover:border-green-400 hover:bg-gray-50'
                                    }`}
                            >
                                <Upload size={48} className="mx-auto text-gray-400 mb-4 sm:w-16 sm:h-16" />
                                <h2 className="text-lg sm:text-xl font-medium text-gray-800 mb-2">
                                    {dragActive ? 'Drop image here' : 'No Image Selected'}
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    {dragActive ? 'Release to upload' : 'Click to browse or drag and drop an image'}
                                </p>
                                <div className="text-sm text-gray-500">
                                    PNG, JPG, JPEG, GIF up to 10MB
                                </div>
                                {uploadError && (
                                    <div className="mt-4 text-red-600 text-sm font-medium">
                                        {uploadError}
                                    </div>
                                )}
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleFileInput}
                                className="hidden"
                            />
                        </div>
                    )}

                    {/* Processing state */}
                    {uploadedImage && isProcessing && (
                        <div className="mt-6 sm:mt-8 grid md:grid-cols-2 gap-4 sm:gap-8">
                            {/* Image preview */}
                            <div className="bg-white rounded-xl p-6 border border-gray-200 min-w-0">
                                <h2 className="text-lg font-medium mb-4">Uploaded Image</h2>
                                <div className="w-full aspect-square sm:aspect-auto sm:max-h-96 overflow-hidden rounded-lg bg-gray-100">
                                    <img
                                        src={imagePreview}
                                        alt="Uploaded plant"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <p className="mt-4 text-sm text-gray-600 truncate" title={uploadedImage.name}>{uploadedImage.name}</p>
                            </div>

                            {/* Processing indicator */}
                            <div className="bg-white rounded-xl p-6 border border-gray-200 flex flex-col items-center justify-center">
                                <Loader2 size={64} className="text-green-600 animate-spin mb-4" />
                                <h2 className="text-xl font-medium mb-2">Analyzing Image...</h2>
                                <p className="text-gray-600 text-center">
                                    Our AI is detecting diseases in your plant image. This may take a few moments.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Results */}
                    {uploadedImage && !isProcessing && result && (
                        <div className="mt-6 sm:mt-8 grid md:grid-cols-2 gap-4 sm:gap-8">
                            {/* Image preview */}
                            <div className="bg-white rounded-xl p-6 border border-gray-200 min-w-0">
                                <h2 className="text-lg font-medium mb-4">Uploaded Image</h2>
                                <div className="w-full aspect-square sm:aspect-auto sm:max-h-96 overflow-hidden rounded-lg bg-gray-100">
                                    <img
                                        src={imagePreview}
                                        alt="Uploaded plant"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <p className="mt-4 text-sm text-gray-600 truncate" title={uploadedImage.name}>{uploadedImage.name}</p>
                                <button
                                    onClick={handleNewDetection}
                                    className="mt-4 w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition cursor-pointer"
                                >
                                    New Detection
                                </button>
                            </div>

                            {/* Results */}
                            <div className="space-y-6">
                                {/* No leaf detected message */}
                                {!result.hasLeaf && result.message && (
                                    <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                                        <p className="text-yellow-800 font-medium">{result.message}</p>
                                    </div>
                                )}

                                {/* Detection Results Card - Enhanced UI */}
                                {result.hasLeaf && result.diagnosis && (
                                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                                        {/* Header with status icon */}
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h2 className="text-xl font-semibold text-gray-900">Detection Results</h2>
                                                <p className="text-sm text-gray-500 mt-1">Analysis completed successfully</p>
                                            </div>
                                            {/* Status Icon - Color-coded */}
                                            {result.diagnosis.disease === 'Healthy' ? (
                                                <div className="p-2 bg-emerald-50 rounded-full">
                                                    <CheckCircle size={24} className="text-emerald-600" />
                                                </div>
                                            ) : (
                                                <div className="p-2 bg-amber-50 rounded-full">
                                                    <AlertCircle size={24} className="text-amber-600" />
                                                </div>
                                            )}
                                        </div>

                                        {/* Disease Name Card - Accent Background */}
                                        <div className={`rounded-lg p-4 mb-6 ${result.diagnosis.disease === 'Healthy'
                                            ? 'bg-emerald-50 border-l-4 border-emerald-500'
                                            : 'bg-amber-50 border-l-4 border-amber-500'
                                            }`}>
                                            <h3 className={`text-xl font-bold ${result.diagnosis.disease === 'Healthy' ? 'text-emerald-800' : 'text-gray-900'
                                                }`}>
                                                {result.diagnosis.disease}
                                            </h3>
                                            {result.diagnosis.disease !== 'Healthy' && result.diagnosis.disease !== 'Undefined' && (
                                                <p className="text-gray-600 text-sm mt-1">
                                                    {result.symptoms?.[0] || 'Disease detected in plant leaf'}
                                                </p>
                                            )}
                                            {result.diagnosis.disease === 'Healthy' && (
                                                <p className="text-emerald-700 text-sm mt-1">No disease symptoms detected</p>
                                            )}
                                        </div>

                                        {/* Confidence + Severity Row */}
                                        <div className="flex items-center gap-6 mb-2">
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-600 mb-2">Confidence Level</p>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                        <div
                                                            className={`h-2 rounded-full transition-all ${result.diagnosis.disease === 'Healthy' ? 'bg-emerald-500' : 'bg-amber-500'
                                                                }`}
                                                            style={{ width: result.diagnosis.confidence }}
                                                        />
                                                    </div>
                                                    <span className="text-lg font-semibold text-gray-800 min-w-[50px]">
                                                        {result.diagnosis.confidence}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-gray-600">Severity:</span>
                                                <span className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${result.diagnosis.disease === 'Healthy' || result.diagnosis.severity === 'No severity'
                                                    ? 'bg-gray-100 text-gray-500'
                                                    : result.diagnosis.severity === 'High'
                                                        ? 'bg-red-100 text-red-700'
                                                        : result.diagnosis.severity === 'Medium'
                                                            ? 'bg-amber-100 text-amber-700'
                                                            : 'bg-emerald-100 text-emerald-700'
                                                    }`}>
                                                    {result.diagnosis.disease === 'Healthy' ? 'N/A' : result.diagnosis.severity}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Symptoms / Treatment / Prevention Tabs */}
                                {result.hasLeaf && (result.symptoms?.length > 0 || result.treatment?.length > 0 || result.prevention?.length > 0) && (
                                    <>
                                        {/* Tab Bar - Clean segmented style */}
                                        <div className="flex border-b border-gray-200 mb-0">
                                            <button
                                                className={`flex-1 py-3 text-sm font-medium transition border-b-2 -mb-px cursor-pointer ${activeInfoTab === 'symptoms'
                                                    ? 'border-green-600 text-green-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                    }`}
                                                onClick={() => setActiveInfoTab('symptoms')}
                                            >
                                                Symptoms
                                            </button>
                                            <button
                                                className={`flex-1 py-3 text-sm font-medium transition border-b-2 -mb-px cursor-pointer ${activeInfoTab === 'treatment'
                                                    ? 'border-green-600 text-green-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                    }`}
                                                onClick={() => setActiveInfoTab('treatment')}
                                            >
                                                Treatment
                                            </button>
                                            <button
                                                className={`flex-1 py-3 text-sm font-medium transition border-b-2 -mb-px cursor-pointer ${activeInfoTab === 'prevention'
                                                    ? 'border-green-600 text-green-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                    }`}
                                                onClick={() => setActiveInfoTab('prevention')}
                                            >
                                                Prevention
                                            </button>
                                        </div>

                                        {/* Tab Content Box */}
                                        <div className="bg-white rounded-b-xl rounded-t-none p-6 border border-t-0 border-gray-200">
                                            {/* Section Header with Icon */}
                                            <div className="flex items-center gap-2 mb-4">
                                                {activeInfoTab === 'symptoms' && <Eye size={20} className="text-amber-600" />}
                                                {activeInfoTab === 'treatment' && <Stethoscope size={20} className="text-sky-600" />}
                                                {activeInfoTab === 'prevention' && <ShieldCheck size={20} className="text-emerald-600" />}
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {activeInfoTab === 'symptoms' && 'Identified Symptoms'}
                                                    {activeInfoTab === 'treatment' && 'Recommended Treatment'}
                                                    {activeInfoTab === 'prevention' && 'Prevention Tips'}
                                                </h3>
                                            </div>

                                            {/* Content List - Numbered circles */}
                                            <ul className="space-y-3">
                                                {activeInfoTab === 'symptoms' && result.symptoms?.map((item, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white text-sm font-medium rounded-full flex items-center justify-center">{index + 1}</span>
                                                        <span className="text-gray-700">{item}</span>
                                                    </li>
                                                ))}
                                                {activeInfoTab === 'treatment' && result.treatment?.map((item, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white text-sm font-medium rounded-full flex items-center justify-center">{index + 1}</span>
                                                        <span className="text-gray-700">{item}</span>
                                                    </li>
                                                ))}
                                                {activeInfoTab === 'prevention' && result.prevention?.map((item, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white text-sm font-medium rounded-full flex items-center justify-center">{index + 1}</span>
                                                        <span className="text-gray-700">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </>
                                )}

                                {/* Notes */}
                                {result.hasLeaf && (
                                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                                        <h2 className="text-lg font-medium mb-3">Personal Notes</h2>
                                        <textarea
                                            value={note}
                                            onChange={(e) => setNote(e.target.value)}
                                            placeholder="Add your own notes about this diagnosis..."
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                                            rows={4}
                                        />
                                    </div>
                                )}

                                {/* Metadata */}
                                {result.metadata && (
                                    <div className="bg-white rounded-xl p-4 border border-gray-200">
                                        <div className="text-xs text-gray-500">
                                            <p>Model: {result.metadata.model}</p>
                                            <p>Tokens Used: {result.metadata.tokensUsed}</p>
                                            <p>Analyzed: {new Date(result.metadata.timestamp).toLocaleString()}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </section>
            </main>
            <Footer />

            {/* Discard Confirmation Modal */}
            {showDiscardModal && (
                <div
                    className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
                    onClick={cancelDiscard}
                >
                    <div
                        className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-red-100 rounded-lg">
                                    <AlertTriangle className="w-5 h-5 text-red-600" />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-800">Discard Diagnosis?</h2>
                            </div>
                            <button
                                onClick={cancelDiscard}
                                className="p-1 text-gray-400 hover:text-gray-600 transition cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">
                            Are you sure you want to discard this diagnosis? This action cannot be undone and the results will be lost.
                        </p>
                        <div className="flex gap-3 justify-end">
                            <Button variant="outline" onClick={cancelDiscard}>
                                Cancel
                            </Button>
                            <Button variant="danger" onClick={confirmDiscard}>
                                Discard
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}
        </>
    )
}
