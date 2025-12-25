import Diagnosis from '../models/Diagnosis.js'
import AIService from '../services/aiService.js'

/**
 * Diagnosis Controller - handles diagnosis-related HTTP requests
 */

/**
 * Analyze plant image for diseases
 * POST /api/diagnose
 */
export const diagnose = async (req, res) => {
    try {
        const { imageUrl } = req.body

        if (!imageUrl) {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'Image URL is required',
                    code: 'MISSING_IMAGE',
                },
            })
        }

        const analysisResult = await AIService.analyzePlantImage(imageUrl)

        res.json({
            success: true,
            data: analysisResult,
        })
    } catch (err) {
        console.error('Diagnosis error:', err)

        // Handle specific errors
        if (err.message === 'AI service not configured') {
            return res.status(500).json({
                success: false,
                error: {
                    message: 'AI service not configured',
                    code: 'SERVICE_ERROR',
                },
            })
        }

        // Handle JSON parse errors from AI response
        if (err instanceof SyntaxError) {
            return res.status(500).json({
                success: false,
                error: {
                    message: 'AI returned invalid format',
                    code: 'PARSE_ERROR',
                    timestamp: new Date().toISOString(),
                },
            })
        }

        res.status(500).json({
            success: false,
            error: {
                message: err.message || 'Failed to analyze image',
                code: 'AI_ERROR',
                timestamp: new Date().toISOString(),
            },
        })
    }
}

/**
 * Save diagnosis to history
 * POST /api/diagnose/save
 */
export const saveDiagnosis = async (req, res) => {
    try {
        const { userId, imageUrl, diagnosis, symptoms, treatment, prevention, hasLeaf, message, metadata, note } = req.body

        if (!userId) {
            return res.status(400).json({
                success: false,
                error: { message: 'User ID is required', code: 'MISSING_USER_ID' },
            })
        }

        const { data, error } = await Diagnosis.create({
            userId,
            imageUrl,
            hasLeaf,
            message,
            diagnosis,
            symptoms,
            treatment,
            prevention,
            metadata,
            note,
        })

        if (error) {
            console.error('Supabase error:', error)
            return res.status(500).json({
                success: false,
                error: { message: error.message, code: 'DATABASE_ERROR' },
            })
        }

        res.json({
            success: true,
            data: data[0],
        })
    } catch (err) {
        console.error('Save diagnosis error:', err)
        res.status(500).json({
            success: false,
            error: {
                message: err.message || 'Failed to save diagnosis',
                code: 'SAVE_ERROR',
                timestamp: new Date().toISOString(),
            },
        })
    }
}

/**
 * Get user's diagnosis history
 * GET /api/diagnoses/:userId
 */
export const getUserDiagnoses = async (req, res) => {
    try {
        const { userId } = req.params
        const { filter } = req.query

        const { data, error } = await Diagnosis.findByUserId(userId, filter)

        if (error) {
            console.error('Supabase error:', error)
            return res.status(500).json({
                success: false,
                error: { message: error.message, code: 'DATABASE_ERROR' },
            })
        }

        res.json({
            success: true,
            data: data,
        })
    } catch (err) {
        console.error('Fetch diagnoses error:', err)
        res.status(500).json({
            success: false,
            error: {
                message: err.message || 'Failed to fetch diagnoses',
                code: 'FETCH_ERROR',
                timestamp: new Date().toISOString(),
            },
        })
    }
}

/**
 * Update a diagnosis
 * PUT /api/diagnoses/:diagnosisId
 */
export const updateDiagnosis = async (req, res) => {
    try {
        const { diagnosisId } = req.params
        const { userId, symptoms, treatment, prevention, note } = req.body

        if (!userId) {
            return res.status(400).json({
                success: false,
                error: { message: 'User ID is required', code: 'MISSING_USER_ID' },
            })
        }

        // Build updates object with only provided fields
        const updates = {}
        if (symptoms !== undefined) updates.symptoms = symptoms
        if (treatment !== undefined) updates.treatment = treatment
        if (prevention !== undefined) updates.prevention = prevention
        if (note !== undefined) updates.note = note

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                error: { message: 'No updates provided', code: 'NO_UPDATES' },
            })
        }

        const { data, error } = await Diagnosis.updateById(diagnosisId, userId, updates)

        if (error) {
            console.error('Supabase error:', error)
            return res.status(500).json({
                success: false,
                error: { message: error.message, code: 'DATABASE_ERROR' },
            })
        }

        if (!data || data.length === 0) {
            return res.status(404).json({
                success: false,
                error: { message: 'Diagnosis not found or unauthorized', code: 'NOT_FOUND' },
            })
        }

        res.json({
            success: true,
            data: data[0],
            message: 'Diagnosis updated successfully',
        })
    } catch (err) {
        console.error('Update diagnosis error:', err)
        res.status(500).json({
            success: false,
            error: {
                message: err.message || 'Failed to update diagnosis',
                code: 'UPDATE_ERROR',
                timestamp: new Date().toISOString(),
            },
        })
    }
}

/**
 * Delete a diagnosis
 * DELETE /api/diagnoses/:diagnosisId
 */
export const deleteDiagnosis = async (req, res) => {
    try {
        const { diagnosisId } = req.params
        const { userId } = req.body

        if (!userId) {
            return res.status(400).json({
                success: false,
                error: { message: 'User ID is required', code: 'MISSING_USER_ID' },
            })
        }

        const { data, error } = await Diagnosis.deleteById(diagnosisId, userId)

        if (error) {
            console.error('Supabase error:', error)
            return res.status(500).json({
                success: false,
                error: { message: error.message, code: 'DATABASE_ERROR' },
            })
        }

        if (!data || data.length === 0) {
            return res.status(404).json({
                success: false,
                error: { message: 'Diagnosis not found or unauthorized', code: 'NOT_FOUND' },
            })
        }

        res.json({
            success: true,
            message: 'Diagnosis deleted successfully',
        })
    } catch (err) {
        console.error('Delete diagnosis error:', err)
        res.status(500).json({
            success: false,
            error: {
                message: err.message || 'Failed to delete diagnosis',
                code: 'DELETE_ERROR',
                timestamp: new Date().toISOString(),
            },
        })
    }
}
