import User from '../models/User.js'
import Diagnosis from '../models/Diagnosis.js'

/**
 * Auth Controller - handles authentication-related HTTP requests
 */

/**
 * Login with email and password
 * POST /api/auth/login
 */
export const login = async (req, res) => {
    const email = (req.body.email || '').trim().toLowerCase()
    const password = (req.body.password || '').trim()

    if (!email || !password) {
        return res.status(400).json({ error: 'Please enter both email and password' })
    }

    const { data, error } = await User.signIn(email, password)

    // Check for error OR missing user/session
    if (error || !data.user || !data.session) {
        // Customize error messages based on Supabase error
        let friendlyError = 'Invalid email or password'
        if (error?.message?.includes('Email not confirmed')) {
            friendlyError = 'Please verify your email before logging in'
        } else if (error?.message?.includes('Invalid login credentials')) {
            friendlyError = 'Incorrect email or password. Please try again'
        } else if (error?.message?.includes('Too many requests')) {
            friendlyError = 'Too many login attempts. Please try again later'
        }
        return res.status(401).json({ error: friendlyError })
    }

    res.json({ user: data.user, session: data.session })
}

/**
 * Create a new user account
 * POST /api/auth/signup
 */
export const signup = async (req, res) => {
    const email = (req.body.email || '').trim().toLowerCase()
    const password = (req.body.password || '').trim()
    const name = (req.body.name || '').trim()

    if (!email || !password) {
        return res.status(400).json({ error: 'Please enter both email and password' })
    }

    const { data, error } = await User.signUp(email, password, name)

    if (error) {
        // Customize error messages
        let friendlyError = 'Unable to create account. Please try again'
        if (error.message?.includes('already registered')) {
            friendlyError = 'This email is already registered. Please log in instead'
        } else if (error.message?.includes('Password should be at least')) {
            friendlyError = 'Password must be at least 6 characters long'
        } else if (error.message?.includes('valid email')) {
            friendlyError = 'Please enter a valid email address'
        }
        return res.status(400).json({ error: friendlyError })
    }

    res.json({ user: data.user, session: data.session })
}

/**
 * Logout the current user
 * POST /api/auth/logout
 */
export const logout = async (req, res) => {
    const { error } = await User.signOut()

    if (error) {
        return res.status(400).json({ error: error.message })
    }

    res.json({ message: 'Logged out successfully!' })
}

/**
 * Send password reset email
 * POST /api/auth/forgot-password
 */
export const forgotPassword = async (req, res) => {
    const email = (req.body.email || '').trim().toLowerCase()

    if (!email) {
        return res.status(400).json({ error: 'Please enter your email address' })
    }

    try {
        // Check if user exists
        const { exists, error: lookupError } = await User.findByEmail(email)

        if (lookupError) {
            console.error('User lookup error:', lookupError)
            return res.status(500).json({ error: 'Failed to verify email. Please try again.' })
        }

        if (!exists) {
            return res.status(404).json({ error: 'No account found with this email address.' })
        }

        // Determine redirect URL based on environment
        const redirectUrl = process.env.NODE_ENV === 'production'
            ? 'https://plantaid.live/reset-password'
            : 'http://localhost:5173/reset-password'

        const { error } = await User.resetPasswordForEmail(email, redirectUrl)

        if (error) {
            console.error('Reset password error:', error)
            return res.status(500).json({ error: 'Failed to send reset email. Please try again.' })
        }

        res.json({ message: 'Password reset email sent successfully' })
    } catch (err) {
        console.error('Forgot password error:', err)
        res.status(500).json({ error: 'Failed to send reset email. Please try again.' })
    }
}

/**
 * Reset password with token
 * POST /api/auth/reset-password
 */
export const resetPassword = async (req, res) => {
    const { accessToken, password } = req.body

    if (!accessToken) {
        return res.status(400).json({ error: 'Invalid or expired reset link. Please request a new one.' })
    }

    if (!password || password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long' })
    }

    try {
        // Set the session using the access token from the email link
        const { error: sessionError } = await User.setSession(accessToken)

        if (sessionError) {
            console.error('Session error:', sessionError)
            return res.status(400).json({ error: 'Invalid or expired reset link. Please request a new one.' })
        }

        // Update the password
        const { error: updateError } = await User.updatePassword(password)

        if (updateError) {
            console.error('Password update error:', updateError)
            return res.status(400).json({ error: updateError.message || 'Failed to reset password' })
        }

        // Sign out after password reset
        await User.signOut()

        res.json({ message: 'Password reset successfully' })
    } catch (err) {
        console.error('Reset password error:', err)
        res.status(500).json({ error: 'Failed to reset password. Please try again.' })
    }
}

/**
 * Update user profile (display name)
 * PUT /api/auth/profile
 */
export const updateProfile = async (req, res) => {
    const { userId, displayName } = req.body

    if (!userId) {
        return res.status(400).json({ error: 'User ID is required' })
    }

    if (!displayName || !displayName.trim()) {
        return res.status(400).json({ error: 'Display name is required' })
    }

    try {
        const { data, error } = await User.updateProfile(userId, {
            display_name: displayName.trim(),
            full_name: displayName.trim(),
        })

        if (error) {
            console.error('Update profile error:', error)
            return res.status(400).json({ error: error.message || 'Failed to update profile' })
        }

        res.json({
            success: true,
            message: 'Profile updated successfully',
            user: data.user
        })
    } catch (err) {
        console.error('Update profile error:', err)
        res.status(500).json({ error: 'Failed to update profile. Please try again.' })
    }
}

/**
 * Change password with current password verification
 * POST /api/auth/change-password
 */
export const changePassword = async (req, res) => {
    const { email, currentPassword, newPassword } = req.body

    if (!email) {
        return res.status(400).json({ error: 'Email is required' })
    }

    if (!currentPassword) {
        return res.status(400).json({ error: 'Current password is required' })
    }

    if (!newPassword || newPassword.length < 6) {
        return res.status(400).json({ error: 'New password must be at least 6 characters long' })
    }

    try {
        const { data, error } = await User.changePassword(email, currentPassword, newPassword)

        if (error) {
            return res.status(400).json({ error: error.message || 'Failed to change password' })
        }

        res.json({ success: true, message: 'Password changed successfully' })
    } catch (err) {
        console.error('Change password error:', err)
        res.status(500).json({ error: 'Failed to change password. Please try again.' })
    }
}

/**
 * Delete user account and all associated data
 * DELETE /api/auth/account
 */
export const deleteAccount = async (req, res) => {
    const { userId } = req.body

    if (!userId) {
        return res.status(400).json({ error: 'User ID is required' })
    }

    try {
        // First delete all user's diagnoses
        await Diagnosis.deleteAllByUserId(userId)

        // Then delete the user account
        const { error } = await User.deleteAccount(userId)

        if (error) {
            console.error('Delete account error:', error)
            return res.status(400).json({ error: error.message || 'Failed to delete account' })
        }

        res.json({ success: true, message: 'Account deleted successfully' })
    } catch (err) {
        console.error('Delete account error:', err)
        res.status(500).json({ error: 'Failed to delete account. Please try again.' })
    }
}

/**
 * Delete all diagnosis history for a user
 * DELETE /api/auth/history
 */
export const deleteHistory = async (req, res) => {
    const { userId } = req.body

    if (!userId) {
        return res.status(400).json({ error: 'User ID is required' })
    }

    try {
        const { error } = await Diagnosis.deleteAllByUserId(userId)

        if (error) {
            console.error('Delete history error:', error)
            return res.status(400).json({ error: error.message || 'Failed to delete history' })
        }

        res.json({ success: true, message: 'History deleted successfully' })
    } catch (err) {
        console.error('Delete history error:', err)
        res.status(500).json({ error: 'Failed to delete history. Please try again.' })
    }
}

