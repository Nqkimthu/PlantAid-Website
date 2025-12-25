import { Router } from 'express'
import {
    diagnose,
    saveDiagnosis,
    getUserDiagnoses,
    updateDiagnosis,
    deleteDiagnosis,
} from '../controllers/diagnosisController.js'

const router = Router()

// POST /api/diagnose - Analyze plant image for diseases
router.post('/', diagnose)

// POST /api/diagnose/save - Save diagnosis to history
router.post('/save', saveDiagnosis)

// GET /api/diagnoses/:userId - Get user's diagnosis history
router.get('/:userId', getUserDiagnoses)

// PUT /api/diagnoses/:diagnosisId - Update a diagnosis
router.put('/:diagnosisId', updateDiagnosis)

// DELETE /api/diagnoses/:diagnosisId - Delete a diagnosis
router.delete('/:diagnosisId', deleteDiagnosis)

export default router
