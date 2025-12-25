import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import OverviewCard from "../components/dashboard/OverviewCard"
import Button from "../components/common/Button"
import DetectionCard from "../components/dashboard/DetectionCard"
import UploadImageModal from "../components/UploadImageModal"
import ViewDiagnosisModal from "../components/ViewDiagnosisModal"
import Toast, { useToast } from "../components/common/Toast"
import LoadingSpinner from "../components/common/LoadingSpinner"
import { Leaf, Worm, BadgePercent, History, Camera, Trash2, X } from "lucide-react"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { API_BASE } from "../utils/api"

export default function Dashboard() {
    const navigate = useNavigate()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isViewModalOpen, setIsViewModalOpen] = useState(false)
    const [selectedDiagnosis, setSelectedDiagnosis] = useState(null)
    const [diagnoses, setDiagnoses] = useState([])
    const { toast, showToast, hideToast } = useToast()
    const [filteredDiagnoses, setFilteredDiagnoses] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [diagnosisToDelete, setDiagnosisToDelete] = useState(null)
    const [historyTabs, setHistoryTabs] = useState([
        {
            tabName: "All Scans",
            filter: "all",
            on: true
        },
        {
            tabName: "Diseased",
            filter: "diseased",
            on: false
        },
        {
            tabName: "Healthy",
            filter: "healthy",
            on: false
        },
        {
            tabName: "No Leaf",
            filter: "no_leaf",
            on: false
        }
    ])

    // Fetch user's diagnoses
    useEffect(() => {
        fetchDiagnoses()
    }, [])

    // Filter diagnoses when tab changes
    useEffect(() => {
        const activeTab = historyTabs.find(tab => tab.on)
        filterDiagnoses(activeTab?.filter || 'all')
    }, [diagnoses, historyTabs])

    async function fetchDiagnoses() {
        try {
            const user = JSON.parse(localStorage.getItem('user'))

            if (!user?.id) {
                setIsLoading(false)
                return
            }

            const response = await fetch(`${API_BASE}/api/diagnoses/${user.id}`)
            const data = await response.json()

            if (data.success) {
                setDiagnoses(data.data)
            }
        } catch (error) {
            console.error('Failed to fetch diagnoses:', error)
        } finally {
            setIsLoading(false)
        }
    }

    function filterDiagnoses(filter) {
        if (filter === 'all') {
            setFilteredDiagnoses(diagnoses)
        } else {
            // Filter by type field (with fallback for existing data without type)
            const filtered = diagnoses.filter(d => {
                const type = d.type || computeType(d)
                return type === filter
            })
            setFilteredDiagnoses(filtered)
        }
    }

    // Compute type from diagnosis data (for backward compatibility)
    function computeType(d) {
        if (!d.has_leaf) return 'no_leaf'
        if (!d.disease || d.disease === 'None' || d.disease === 'Healthy') return 'healthy'
        return 'diseased'
    }

    function chooseTab(tabName) {
        setHistoryTabs(prevHistoryTabs => prevHistoryTabs.map(thisTab => {
            if (thisTab.tabName === tabName) {
                thisTab.on = true
            } else {
                thisTab.on = false
            }
            return thisTab
        })
        )
    }

    function handleUpload(imageFile) {
        setIsModalOpen(false)
        navigate('/detect', { state: { imageFile } })
    }

    function handleViewDiagnosis(diagnosis) {
        setSelectedDiagnosis(diagnosis)
        setIsViewModalOpen(true)
    }

    function handleCloseViewModal() {
        setIsViewModalOpen(false)
        setSelectedDiagnosis(null)
    }

    function handleRemoveDiagnosis(diagnosis) {
        setDiagnosisToDelete(diagnosis)
        setDeleteModalOpen(true)
    }

    async function confirmDelete() {
        if (!diagnosisToDelete) return

        try {
            const user = JSON.parse(localStorage.getItem('user'))

            const response = await fetch(`${API_BASE}/api/diagnoses/${diagnosisToDelete.id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId: user?.id }),
            })

            const data = await response.json()

            if (data.success) {
                // Remove from local state
                setDiagnoses(prev => prev.filter(d => d.id !== diagnosisToDelete.id))
                showToast('Diagnosis deleted successfully!', 'success')
            } else {
                showToast(data.error?.message || 'Failed to delete diagnosis', 'error')
            }
        } catch (error) {
            console.error('Delete error:', error)
            showToast('Failed to delete diagnosis. Please try again.', 'error')
        } finally {
            setDeleteModalOpen(false)
            setDiagnosisToDelete(null)
        }
    }

    function cancelDelete() {
        setDeleteModalOpen(false)
        setDiagnosisToDelete(null)
    }

    // Handle Escape key for delete modal
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === 'Escape' && deleteModalOpen) {
                cancelDelete()
            }
        }

        if (deleteModalOpen) {
            document.addEventListener('keydown', handleKeyDown)
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [deleteModalOpen])

    // Calculate stats using type (with fallback)
    const totalScans = diagnoses.length
    const healthyPlants = diagnoses.filter(d => (d.type || computeType(d)) === 'healthy').length
    const diseasedPlants = diagnoses.filter(d => (d.type || computeType(d)) === 'diseased').length
    const noLeafScans = diagnoses.filter(d => (d.type || computeType(d)) === 'no_leaf').length

    // Map filter to count for tab labels
    const filterCounts = {
        all: totalScans,
        diseased: diseasedPlants,
        healthy: healthyPlants,
        no_leaf: noLeafScans
    }

    const historyTabsElements = historyTabs.map((historyTab, index) => (
        <li
            key={index}
            className={`cursor-pointer px-3 py-1.5 rounded-full transition whitespace-nowrap text-xs sm:text-sm ${historyTab.on ? "bg-white hover:bg-white/80" : "hover:bg-gray-500/10"} ${historyTab.on ? "" : "text-gray-600 hover:text-gray-800"}`}
            onClick={() => chooseTab(historyTab.tabName)}
        >
            {historyTab.tabName} <span className="hidden sm:inline">({filterCounts[historyTab.filter]})</span><span className="sm:hidden">({filterCounts[historyTab.filter]})</span>
        </li>
    ))

    // Calculate average confidence, excluding null/NaN values
    const validConfidences = diagnoses
        .map(d => parseFloat(d.confidence))
        .filter(conf => !isNaN(conf) && conf !== null)
    const avgConfidence = validConfidences.length > 0
        ? Math.round(validConfidences.reduce((sum, conf) => sum + conf, 0) / validConfidences.length) + '%'
        : '0%'

    return (
        <>
            <Header />
            <main className="bg-gray-50 pt-30 pb-16">
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto">

                    {/* Overview */}
                    <div className="mb-8">
                        <h1 className="text-2xl sm:text-4xl font-medium">Dashboard</h1>
                        <p className="mt-2 text-gray-600">Welcome back! Here's your plant health overview.</p>
                        <div className="mt-8 grid lg:grid-cols-4 grid-cols-2 gap-4">
                            <OverviewCard
                                dataName="Total Scans"
                                dataIcon={<History size={16} />}
                                dataNumber={totalScans.toString()}
                            />
                            <OverviewCard
                                dataName="Healthy Plants"
                                dataIcon={<Leaf size={16} />}
                                dataColor="text-green-600"
                                dataNumber={healthyPlants.toString()}
                            />
                            <OverviewCard
                                dataName="Diseased Plants"
                                dataIcon={<Worm size={16} />}
                                dataColor="text-red-600"
                                dataNumber={diseasedPlants.toString()}
                            />
                            <OverviewCard
                                dataName="Avg. Confidence"
                                dataIcon={<BadgePercent size={16} />}
                                dataColor="text-blue-600"
                                dataNumber={avgConfidence}
                            />
                        </div>
                    </div>

                    {/* Start detecting */}
                    <div className="my-8 bg-linear-to-br from-green-50 to-blue-50 border border-green-200 rounded-xl p-6 flex sm:flex-row justify-between sm:items-center items-start flex-col gap-4">
                        <div className="">
                            <h2 className="text-xl font-medium">Start New Detection</h2>
                            <p className="mt-2 text-gray-600">Upload a plant image to check for diseases</p>
                        </div>
                        <Button
                            variant="primary"
                            icon={Camera}
                            onClick={() => setIsModalOpen(true)}
                        >
                            New detection
                        </Button>
                    </div>

                    {/* History */}
                    <div className="my-8 flex flex-col">
                        {/* Filters */}
                        <ul className="rounded-full bg-gray-200 w-full sm:w-fit flex flex-row p-1 font-medium gap-1 overflow-x-auto scrollbar-hide">
                            {historyTabsElements}
                        </ul>

                        {/* Past Detections */}
                        <div className="mt-8 grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-8 gap-4">
                            {isLoading ? (
                                <div className="col-span-full py-8">
                                    <LoadingSpinner size="lg" text="Loading your diagnoses..." />
                                </div>
                            ) : filteredDiagnoses.length === 0 ? (
                                <p className="text-gray-600 col-span-full text-center py-8">No diagnoses found. Start by uploading a plant image!</p>
                            ) : (
                                filteredDiagnoses.map((diagnosis) => (
                                    <DetectionCard
                                        key={diagnosis.id}
                                        name={diagnosis.disease || 'No Disease'}
                                        intensity={diagnosis.severity || 'N/A'}
                                        date={new Date(diagnosis.created_at).toLocaleString('en-US', {
                                            month: 'short',
                                            day: '2-digit',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            hour12: true
                                        })}
                                        image={diagnosis.image_url}
                                        percent={`${diagnosis.confidence}` || 'N/A'}
                                        diagnosis={diagnosis}
                                        onViewClick={handleViewDiagnosis}
                                        onRemoveClick={handleRemoveDiagnosis}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />

            <UploadImageModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onUpload={handleUpload}
            />

            <ViewDiagnosisModal
                isOpen={isViewModalOpen}
                onClose={handleCloseViewModal}
                diagnosis={selectedDiagnosis}
                onRemove={handleRemoveDiagnosis}
                showToast={showToast}
                onUpdate={(updatedDiagnosis) => {
                    // Update local state with updated diagnosis
                    setDiagnoses(prev => prev.map(d =>
                        d.id === updatedDiagnosis.id ? updatedDiagnosis : d
                    ))
                    setSelectedDiagnosis(updatedDiagnosis)
                }}
            />

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deleteModalOpen && (
                <div
                    className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
                    onClick={cancelDelete}
                >
                    <div
                        className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-red-100 rounded-lg">
                                    <Trash2 className="w-5 h-5 text-red-600" />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-800">Delete Diagnosis?</h2>
                            </div>
                            <button
                                onClick={cancelDelete}
                                className="p-1 text-gray-400 hover:text-gray-600 transition cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">
                            Are you sure you want to delete this diagnosis? This action cannot be undone.
                        </p>
                        <div className="flex gap-3 justify-end">
                            <Button variant="outline" onClick={cancelDelete}>
                                Cancel
                            </Button>
                            <Button variant="danger" onClick={confirmDelete}>
                                Delete
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}