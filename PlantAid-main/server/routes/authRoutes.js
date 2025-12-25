import { Router } from 'express'
import {
    login,
    signup,
    logout,
    forgotPassword,
    resetPassword,
    updateProfile,
    changePassword,
    deleteHistory,
    deleteAccount,
} from '../controllers/authController.js'

const router = Router()

// POST /api/auth/login - Login with email and password
router.post('/login', login)

// POST /api/auth/signup - Create a new user account
router.post('/signup', signup)

// POST /api/auth/logout - Logout the current user
router.post('/logout', logout)

// POST /api/auth/forgot-password - Send password reset email
router.post('/forgot-password', forgotPassword)

// POST /api/auth/reset-password - Reset password with token
router.post('/reset-password', resetPassword)

// PUT /api/auth/profile - Update user profile (display name)
router.put('/profile', updateProfile)

// POST /api/auth/change-password - Change password with verification
router.post('/change-password', changePassword)

// DELETE /api/auth/history - Delete all diagnosis history
router.delete('/history', deleteHistory)

// DELETE /api/auth/account - Delete user account
router.delete('/account', deleteAccount)

export default router
