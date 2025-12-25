import { createContext, useContext, useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const AuthContext = createContext({})

// Create Supabase client ONCE outside component to prevent multiple instances
const supabaseUrl = 'https://zoutdkuoqlmlwoyutdhy.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	const [session, setSession] = useState(null)
	const [loading, setLoading] = useState(true)
	const [sessionExpired, setSessionExpired] = useState(false)


	useEffect(() => {
		let cancelled = false
		async function init() {
			const storedUser = localStorage.getItem('user')
			const storedSession = localStorage.getItem('session')
			if (storedUser && storedSession) {
				try {
					const parsedSession = JSON.parse(storedSession)

					// Check if session has expired
					const expiresAt = parsedSession?.expires_at
					if (expiresAt && new Date(expiresAt * 1000) < new Date()) {
						// Session expired
						setSessionExpired(true)
						logout()
						if (!cancelled) setLoading(false)
						return
					}

					setSession(parsedSession)
					setUser(JSON.parse(storedUser))

					// Fetch fresh user profile from Supabase using access token
					if (parsedSession?.access_token) {
						try {
							const { data, error } = await supabase.auth.getUser(parsedSession.access_token)
							if (!cancelled && data?.user && !error) {
								setUser(data.user)
								localStorage.setItem('user', JSON.stringify(data.user))
							} else if (error) {
								// Session expired or invalid - clear stored data and notify user
								setSessionExpired(true)
								logout()
							}
						} catch (err) {
							// Network or other error - keep existing session
							console.error('Failed to refresh user session:', err)
						}
					}
				} catch (parseError) {
					// Invalid stored data - clear it
					logout()
				}
			}
			if (!cancelled) setLoading(false)
		}
		init()
		return () => { cancelled = true }
	}, [])

	const login = (userData, sessionData) => {
		setUser(userData)
		setSession(sessionData)
		setSessionExpired(false)
		localStorage.setItem('user', JSON.stringify(userData))
		localStorage.setItem('session', JSON.stringify(sessionData))
	}

	const logout = () => {
		setUser(null)
		setSession(null)
		setSessionExpired(false)
		localStorage.removeItem('user')
		localStorage.removeItem('session')
	}

	const clearExpiredNotification = () => {
		setSessionExpired(false)
	}

	// Update user data (for profile changes)
	const updateUser = (updates) => {
		const updatedUser = {
			...user,
			user_metadata: {
				...user?.user_metadata,
				...updates,
			},
		}
		setUser(updatedUser)
		localStorage.setItem('user', JSON.stringify(updatedUser))
	}

	return (
		<AuthContext.Provider value={{ user, session, loading, sessionExpired, login, logout, clearExpiredNotification, updateUser }}>
			{children}
		</AuthContext.Provider>
	)
}

export const useAuth = () => useContext(AuthContext)