import { useState, useEffect } from 'react'
import { X, Leaf, AlertTriangle, CheckCircle, Trash2, Save, AlertCircle, Eye, Stethoscope, ShieldCheck } from 'lucide-react'
import UnsavedChangesModal from './UnsavedChangesModal'
import Button from './common/Button'
import { API_BASE } from '../utils/api'

export default function ViewDiagnosisModal({ isOpen, onClose, diagnosis, onRemove, onUpdate, showToast }) {
    const [activeInfoTab, setActiveInfoTab] = useState('symptoms')
    const [note, setNote] = useState('')
    const [hasChanges, setHasChanges] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [showUnsavedModal, setShowUnsavedModal] = useState(false)

    // Initialize state when diagnosis changes
    useEffect(() => {
        if (diagnosis) {
            setNote(diagnosis.note || '')
            setActiveInfoTab('symptoms')
            setHasChanges(false)
        }
    }, [diagnosis])

    // Track changes (only note can be edited now)
    useEffect(() => {
        if (!diagnosis) return
        const originalNote = diagnosis.note || ''
        setHasChanges(note !== originalNote)
    }, [diagnosis, note])

    // Handle browser tab close warning
    useEffect(() => {
        function handleBeforeUnload(e) {
            if (hasChanges) {
                e.preventDefault()
                e.returnValue = ''
            }
        }

        if (isOpen && hasChanges) {
            window.addEventListener('beforeunload', handleBeforeUnload)
        }

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload)
        }
    }, [isOpen, hasChanges])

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
    }, [isOpen, hasChanges])

    async function handleSave() {
        if (!diagnosis || !hasChanges) return

        setIsSaving(true)
        try {
            const user = JSON.parse(localStorage.getItem('user'))
            if (!user?.id) {
                showToast?.('Please log in to save changes', 'warning')
                return
            }

            const response = await fetch(`${API_BASE}/api/diagnoses/${diagnosis.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id,
                    note: note,
                }),
            })

            const data = await response.json()

            if (data.success) {
                showToast?.('Changes saved successfully!', 'success')
                setHasChanges(false)
                // Update parent state
                onUpdate?.(data.data)
            } else {
                showToast?.(data.error?.message || 'Failed to save changes', 'error')
            }
        } catch (error) {
            console.error('Save error:', error)
            showToast?.('Failed to save changes. Please try again.', 'error')
        } finally {
            setIsSaving(false)
        }
    }

    function handleClose() {
        if (hasChanges) {
            setShowUnsavedModal(true)
        } else {
            onClose()
        }
    }

    function handleDiscardChanges() {
        setShowUnsavedModal(false)
        setNote(diagnosis?.note || '')
        setHasChanges(false)
        showToast?.('Changes discarded', 'info')
        onClose()
    }

    async function handleSaveAndClose() {
        await handleSave()
        setShowUnsavedModal(false)
        onClose()
    }

    if (!isOpen || !diagnosis) return null

    // Get data arrays (handle both old and new schema)
    const symptoms = diagnosis.symptoms || []
    const treatment = diagnosis.treatment || []
    const prevention = diagnosis.prevention || []
    // Fallback for old data with recommendations
    const hasNewSchema = symptoms.length > 0 || treatment.length > 0 || prevention.length > 0
    const recommendations = diagnosis.recommendations || []

    // Determine severity badge color
    const getSeverityColor = () => {
        if (diagnosis.severity === 'No severity') return 'bg-gray-100 text-gray-600'
        if (diagnosis.severity === 'Low') return 'bg-emerald-100 text-emerald-700'
        if (diagnosis.severity === 'Medium') return 'bg-amber-100 text-amber-700'
        if (diagnosis.severity === 'High') return 'bg-red-100 text-red-700'
        return 'bg-gray-100 text-gray-600'
    }

    // Determine status icon and color
    const getStatusInfo = () => {
        const disease = diagnosis.disease
        if (!diagnosis.has_leaf || disease === 'None' || disease === 'Healthy') {
            return {
                icon: <CheckCircle size={20} />,
                label: 'Healthy',
                color: 'text-green-600 bg-green-50'
            }
        }
        return {
            icon: <AlertTriangle size={20} />,
            label: 'Disease Detected',
            color: 'text-red-600 bg-red-50'
        }
    }

    const statusInfo = getStatusInfo()

    // Get current tab content
    const getTabContent = () => {
        if (!hasNewSchema && recommendations.length > 0) {
            // Legacy: show old recommendations
            return recommendations
        }

        switch (activeInfoTab) {
            case 'symptoms':
                return symptoms
            case 'treatment':
                return treatment
            case 'prevention':
                return prevention
            default:
                return []
        }
    }

    return (
        <>
            <div
                className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
                onClick={handleClose}
            >
                <div
                    className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <Leaf size={20} className="text-green-600" />
                            </div>
                            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Diagnosis Details</h2>
                            {hasChanges && (
                                <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                                    Unsaved
                                </span>
                            )}
                        </div>
                        <button
                            onClick={handleClose}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition cursor-pointer"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6 overflow-y-auto flex-1">
                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                            {/* Image Section */}
                            <div>
                                <img
                                    src={diagnosis.image_url}
                                    alt="Plant scan"
                                    className="w-full h-48 sm:h-64 object-cover rounded-xl border border-gray-200"
                                />
                            </div>

                            {/* Details Section */}
                            <div className="space-y-4">
                                {/* Status Card - Dynamic based on detection result */}
                                {!diagnosis.has_leaf ? (
                                    /* Non-leaf case - Gray styling with info message */
                                    <div className="rounded-lg p-3 sm:p-4 bg-gray-100 border-l-4 border-gray-400">
                                        <div className="flex items-center gap-2 mb-1 sm:mb-2">
                                            <AlertCircle size={16} className="text-gray-500" />
                                            <h3 className="text-sm sm:text-xl font-bold text-gray-700">No Leaf Detected</h3>
                                        </div>
                                        <p className="text-xs sm:text-sm text-gray-600">
                                            The uploaded image does not appear to contain a plant leaf.
                                        </p>
                                    </div>
                                ) : (
                                    /* Disease/Healthy case */
                                    <div className={`rounded-lg p-3 sm:p-4 ${diagnosis.disease === 'Healthy' || diagnosis.disease === 'None'
                                        ? 'bg-emerald-50 border-l-4 border-emerald-500'
                                        : 'bg-amber-50 border-l-4 border-amber-500'
                                        }`}>
                                        <h3 className={`text-sm sm:text-xl font-bold ${diagnosis.disease === 'Healthy' || diagnosis.disease === 'None'
                                            ? 'text-emerald-800'
                                            : 'text-gray-900'
                                            }`}>
                                            {diagnosis.disease || 'No Disease'}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1 sm:mt-2">
                                            <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide ${getSeverityColor()}`}>
                                                {diagnosis.severity || 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Confidence */}
                                <div>
                                    <p className="text-sm text-gray-500 mb-2">Confidence Level</p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all ${!diagnosis.has_leaf
                                                    ? 'bg-gray-400'
                                                    : diagnosis.disease === 'Healthy' || diagnosis.disease === 'None'
                                                        ? 'bg-emerald-500'
                                                        : 'bg-amber-500'
                                                    }`}
                                                style={{ width: diagnosis.confidence || '0%' }}
                                            />
                                        </div>
                                        <span className="text-lg font-semibold text-gray-700 min-w-[50px]">
                                            {diagnosis.confidence || 'N/A'}
                                        </span>
                                    </div>
                                </div>

                                {/* Scan Date */}
                                <div>
                                    <p className="text-xs sm:text-sm text-gray-500 mb-1">Scanned On</p>
                                    <p className="text-xs sm:text-sm text-gray-700 font-medium">
                                        {new Date(diagnosis.created_at).toLocaleString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            hour12: true
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {diagnosis.has_leaf && (hasNewSchema || recommendations.length > 0) && (
                            <div className="mt-6">
                                {hasNewSchema ? (
                                    <>
                                        {/* Tab Bar - Clean underline style */}
                                        <div className="flex border-b border-gray-200 mb-4">
                                            <button
                                                className={`flex-1 py-2.5 text-sm font-medium transition border-b-2 -mb-px cursor-pointer ${activeInfoTab === 'symptoms'
                                                    ? 'border-green-600 text-green-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                    }`}
                                                onClick={() => setActiveInfoTab('symptoms')}
                                            >
                                                Symptoms
                                            </button>
                                            <button
                                                className={`flex-1 py-2.5 text-sm font-medium transition border-b-2 -mb-px cursor-pointer ${activeInfoTab === 'treatment'
                                                    ? 'border-green-600 text-green-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                    }`}
                                                onClick={() => setActiveInfoTab('treatment')}
                                            >
                                                Treatment
                                            </button>
                                            <button
                                                className={`flex-1 py-2.5 text-sm font-medium transition border-b-2 -mb-px cursor-pointer ${activeInfoTab === 'prevention'
                                                    ? 'border-green-600 text-green-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                    }`}
                                                onClick={() => setActiveInfoTab('prevention')}
                                            >
                                                Prevention
                                            </button>
                                        </div>

                                        {/* Section Header with Icon */}
                                        <div className="flex items-center gap-2 mb-3">
                                            {activeInfoTab === 'symptoms' && <Eye size={16} className="text-amber-600" />}
                                            {activeInfoTab === 'treatment' && <Stethoscope size={16} className="text-sky-600" />}
                                            {activeInfoTab === 'prevention' && <ShieldCheck size={16} className="text-emerald-600" />}
                                            <h4 className="text-sm sm:text-lg font-semibold text-gray-800">
                                                {activeInfoTab === 'symptoms' && 'Identified Symptoms'}
                                                {activeInfoTab === 'treatment' && 'Recommended Treatment'}
                                                {activeInfoTab === 'prevention' && 'Prevention Tips'}
                                            </h4>
                                        </div>
                                    </>
                                ) : (
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Treatment Recommendations</h3>
                                )}

                                {/* Tab Content - Numbered circles */}
                                <ul className="space-y-3">
                                    {getTabContent().map((item, index) => (
                                        <li key={index} className="flex items-start gap-2 sm:gap-3">
                                            <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-green-600 text-white text-xs sm:text-sm font-medium rounded-full flex items-center justify-center">{index + 1}</span>
                                            <span className="text-sm sm:text-base text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Notes Section */}
                        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                            <h3 className="text-sm sm:text-lg font-semibold text-gray-800 mb-2 sm:mb-3">Personal Notes</h3>
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Add your own notes about this diagnosis..."
                                className="w-full p-2 sm:p-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                                rows={3}
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-row justify-between gap-2 p-4 sm:p-6 border-t border-gray-200">
                        <div className="flex gap-2">
                            {onRemove && (
                                <button
                                    onClick={() => { onRemove(diagnosis); onClose(); }}
                                    className="inline-flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2.5 rounded-lg font-medium transition-all cursor-pointer bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm"
                                >
                                    <Trash2 size={14} className="sm:w-4 sm:h-4" />
                                    <span className="hidden sm:inline">Remove</span>
                                </button>
                            )}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                disabled={!hasChanges || isSaving}
                                className={`inline-flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2.5 rounded-lg font-medium transition-all cursor-pointer text-xs sm:text-sm ${!hasChanges ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'
                                    }`}
                            >
                                <Save size={14} className="sm:w-4 sm:h-4" />
                                <span className="hidden sm:inline">{isSaving ? 'Saving...' : 'Save'}</span>
                            </button>
                            <button
                                onClick={handleClose}
                                className="inline-flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2.5 rounded-lg font-medium transition-all cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs sm:text-sm"
                            >
                                <X size={14} className="sm:hidden" />
                                <span className="hidden sm:inline">Close</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div >

            <UnsavedChangesModal
                isOpen={showUnsavedModal}
                onDiscard={handleDiscardChanges}
                onCancel={() => setShowUnsavedModal(false)}
                onSave={handleSaveAndClose}
                isSaving={isSaving}
            />
        </>
    )
}
