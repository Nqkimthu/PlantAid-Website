import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from './common/LoadingSpinner'

export default function ProtectedRoute({ children }) {
	const { user, session, loading } = useAuth()

	if (loading) {
		return <LoadingSpinner fullPage text="Loading..." />
	}

	if (!user || !session) {
		return <Navigate to="/login" replace />
	}

	return children
}
