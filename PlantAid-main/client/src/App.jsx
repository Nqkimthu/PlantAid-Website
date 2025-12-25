import { Routes, Route } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import Solution from "./pages/Solution"
import Contact from "./pages/Contact"
import AuthLayout from "./pages/AuthLayout"
import LogIn from "./components/auth/LogIn"
import SignUp from "./components/auth/SignUp"
import ForgotPassword from "./components/auth/ForgotPassword"
import ResetPassword from "./components/auth/ResetPassword"
import ProtectedRoute from "./components/ProtectedRoute"
import NotFound from "./pages/NotFound"
import Dashboard from "./pages/Dashboard"
import Detect from "./pages/Detect"
import Profile from "./pages/Profile"
import SessionExpiredModal from "./components/SessionExpiredModal"
import { useAuth } from "./contexts/AuthContext"

function HomeRedirect() {
	const { user, session } = useAuth()

	// If logged in, show dashboard at root
	if (user && session) {
		return (
			<ProtectedRoute>
				<Dashboard />
			</ProtectedRoute>
		)
	}

	// Otherwise show home page
	return <Home />
}

export default function App() {
	return (
		<>
			<SessionExpiredModal />
			<Routes>
				{/* Home - redirects to dashboard if logged in */}
				<Route path="/" element={<HomeRedirect />} />

				{/* Public pages */}
				<Route path="/about" element={<About />} />
				<Route path="/solution" element={<Solution />} />
				<Route path="/contact" element={<Contact />} />

				{/* Auth routes */}
				<Route element={<AuthLayout />}>
					<Route path="/login" element={<LogIn />} />
					<Route path="/signup" element={<SignUp />} />
					<Route path="/forgot-password" element={<ForgotPassword />} />
					<Route path="/reset-password" element={<ResetPassword />} />
				</Route>

				{/* Protected routes */}
				<Route path="/detect" element={
					<ProtectedRoute>
						<Detect />
					</ProtectedRoute>
				} />
				<Route path="/profile" element={
					<ProtectedRoute>
						<Profile />
					</ProtectedRoute>
				} />

				{/* 404 - Must be last */}
				<Route path="*" element={<NotFound />} />
			</Routes>
		</>
	)
}

