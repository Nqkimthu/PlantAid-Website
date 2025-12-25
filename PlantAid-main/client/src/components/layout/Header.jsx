import { Leaf, Menu, LogOut, User, X } from "lucide-react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { useAuth } from '../../contexts/AuthContext'
import { API_BASE } from '../../utils/api'

export default function Header() {
    const [isLog, setIsLog] = useState(false)
    const [open, setOpen] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [logoutModalOpen, setLogoutModalOpen] = useState(false)
    const dropdownRef = useRef(null)
    const mobileMenuRef = useRef(null)
    const { user, session, logout } = useAuth()

    const navigate = useNavigate()
    const location = useLocation()
    const isOnSignupPage = location.pathname === '/signup'

    useEffect(() => {
        if (user && session) {
            setIsLog(true)
        } else {
            setIsLog(false)
        }
    }, [user, session])

    // Close dropdown on outside click or Escape key
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false)
            }
        }

        function handleEscKey(event) {
            if (event.key === 'Escape') {
                setOpen(false)
                setMobileMenuOpen(false)
            }
        }

        if (open || mobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside)
            document.addEventListener('keydown', handleEscKey)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.removeEventListener('keydown', handleEscKey)
        }
    }, [open, mobileMenuOpen])

    // Prevent body scroll when mobile menu is open (without layout shift)
    useEffect(() => {
        if (mobileMenuOpen) {
            // Get scrollbar width before hiding it
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
            document.body.style.overflow = 'hidden'
            document.body.style.paddingRight = `${scrollbarWidth}px`
        } else {
            document.body.style.overflow = ''
            document.body.style.paddingRight = ''
        }
        return () => {
            document.body.style.overflow = ''
            document.body.style.paddingRight = ''
        }
    }, [mobileMenuOpen])

    function showLogoutModal() {
        setLogoutModalOpen(true)
        setOpen(false)
    }

    function cancelLogout() {
        setLogoutModalOpen(false)
    }

    async function confirmLogout() {
        try {
            await fetch(`${API_BASE}/api/auth/logout`, { method: 'POST' })

            logout()
        } catch (e) {
            console.error('Logout failed:', e.message)
        } finally {
            setLogoutModalOpen(false)
            setMobileMenuOpen(false)
            navigate("/")
        }
    }

    function toggleDropdown() {
        setOpen(prev => !prev)
    }

    function closeDropdown() {
        setOpen(false)
    }

    function toggleMobileMenu() {
        setMobileMenuOpen(prev => !prev)
    }

    function closeMobileMenu() {
        setMobileMenuOpen(false)
    }

    return (
        <>
            <div className="fixed w-full z-50">
                <header className="border-b border-gray-200 bg-white/60 backdrop-blur">
                    <nav className="flex flex-row justify-between items-center py-2 px-8">
                        <Link className="flex flex-row items-center text-lg hover:cursor-pointer" to="/">
                            <Leaf className="text-green-600" />
                            <span className="ml-2 text-lg">PlantAid</span>
                        </Link>
                        <div className="flex flex-row items-center text-md">
                            {/* Show navigation for guests; show display name for logged-in users */}
                            {!isLog && (
                                <>
                                    <Link to="/about" className="sm:block hidden px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors">About</Link>
                                    <Link to="/solution" className="sm:block hidden px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors">Solution</Link>
                                    <Link to="/contact" className="sm:block hidden px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors">Contact</Link>
                                    {isOnSignupPage ? (
                                        <Link to="/login" className="sm:block hidden ml-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors">Log in</Link>
                                    ) : (
                                        <Link to="/signup" className="sm:block hidden ml-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors">Sign up</Link>
                                    )}
                                </>
                            )}
                            {isLog && (
                                <div ref={dropdownRef} className="relative hidden sm:block">
                                    <button onClick={toggleDropdown} className="px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors flex flex-row items-center gap-2 cursor-pointer">
                                        <User size={16} className="text-green-600" />
                                        <span>{user?.user_metadata?.display_name || user?.user_metadata?.full_name || user?.email}</span>
                                    </button>
                                    {open && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-md py-2 z-50">
                                            <Link onClick={closeDropdown} to="/" className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors">Dashboard</Link>
                                            <Link onClick={closeDropdown} to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors">Profile</Link>
                                            <button onClick={showLogoutModal} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex flex-row items-center gap-2 cursor-pointer">
                                                <LogOut size={14} />
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                            {/* Mobile menu button */}
                            <button
                                onClick={toggleMobileMenu}
                                className="sm:hidden ml-4 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            >
                                <Menu size={20} />
                            </button>
                        </div>
                    </nav>
                </header>
            </div>

            {/* Mobile Sidebar - rendered via portal for true floating */}
            {createPortal(
                <>
                    {/* Mobile Sidebar Overlay */}
                    <div
                        className={`fixed inset-0 bg-black/30 z-[60] sm:hidden transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                        onClick={closeMobileMenu}
                    />

                    {/* Mobile Sidebar */}
                    <div
                        ref={mobileMenuRef}
                        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-[60] sm:hidden transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                    >
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <Leaf className="text-green-600" size={20} />
                                <span className="font-medium">Menu</span>
                            </div>
                            <button
                                onClick={closeMobileMenu}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Sidebar Content */}
                        <div className="p-4">
                            {/* User info for logged in users */}
                            {isLog && (
                                <div className="mb-6 pb-4 border-b border-gray-200">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                            <User size={20} className="text-green-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{user?.user_metadata?.display_name || user?.user_metadata?.full_name || 'User'}</p>
                                            <p className="text-xs text-gray-500">{user?.email}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Navigation Links */}
                            <nav className="space-y-2">
                                {!isLog ? (
                                    <>
                                        <Link
                                            to="/about"
                                            onClick={closeMobileMenu}
                                            className="block px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors"
                                        >
                                            About
                                        </Link>
                                        <Link
                                            to="/solution"
                                            onClick={closeMobileMenu}
                                            className="block px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors"
                                        >
                                            Solution
                                        </Link>
                                        <Link
                                            to="/contact"
                                            onClick={closeMobileMenu}
                                            className="block px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors"
                                        >
                                            Contact
                                        </Link>
                                        <div className="pt-4 border-t border-gray-200 mt-4 space-y-2">
                                            <Link
                                                to="/login"
                                                onClick={closeMobileMenu}
                                                className="block px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-center rounded-lg transition-colors font-medium"
                                            >
                                                Log in
                                            </Link>
                                            <Link
                                                to="/signup"
                                                onClick={closeMobileMenu}
                                                className="block px-4 py-3 bg-gray-100 hover:bg-gray-200 text-center rounded-lg transition-colors font-medium"
                                            >
                                                Sign up
                                            </Link>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/"
                                            onClick={closeMobileMenu}
                                            className="block px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors"
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            to="/profile"
                                            onClick={closeMobileMenu}
                                            className="block px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors"
                                        >
                                            Profile
                                        </Link>
                                        <div className="pt-4 border-t border-gray-200 mt-4">
                                            <button
                                                onClick={showLogoutModal}
                                                className="w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                                            >
                                                <LogOut size={18} />
                                                Logout
                                            </button>
                                        </div>
                                    </>
                                )}
                            </nav>
                        </div>
                    </div>
                </>,
                document.body
            )}

            {/* Logout Confirmation Modal */}
            {logoutModalOpen && (
                <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-[70] p-4">
                    <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <LogOut className="text-red-600" size={24} />
                            <h2 className="text-lg font-semibold">Log Out?</h2>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">
                            Are you sure you want to log out of your account?
                        </p>
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={cancelLogout}
                                className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-medium rounded-lg transition cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmLogout}
                                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition cursor-pointer"
                            >
                                Log Out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}