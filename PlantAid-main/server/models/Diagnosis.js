import { supabaseAdmin } from '../config/supabase.js'

/**
 * Diagnosis Model - handles all diagnosis-related database operations
 */
const Diagnosis = {
    /**
     * Create a new diagnosis record
     */
    async create(diagnosisData) {
        const {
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
        } = diagnosisData

        // Compute type based on hasLeaf and disease
        let type = 'no_leaf'
        if (hasLeaf) {
            const disease = diagnosis?.disease
            if (!disease || disease === 'None' || disease === 'Healthy') {
                type = 'healthy'
            } else {
                type = 'diseased'
            }
        }

        return await supabaseAdmin.from('diagnoses').insert({
            user_id: userId,
            image_url: imageUrl,
            has_leaf: hasLeaf,
            message: message,
            disease: diagnosis?.disease || null,
            confidence: diagnosis?.confidence || null,
            severity: diagnosis?.severity || null,
            symptoms: symptoms || [],
            treatment: treatment || [],
            prevention: prevention || [],
            note: note || null,
            model: metadata?.model || null,
            tokens_used: metadata?.tokensUsed || 0,
            type: type,
            created_at: new Date().toISOString(),
        }).select()
    },

    /**
     * Find all diagnoses for a user with optional filtering
     */
    async findByUserId(userId, filter = null) {
        let query = supabaseAdmin
            .from('diagnoses')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })

        // Apply filters
        if (filter === 'diseased') {
            query = query.eq('has_leaf', true).neq('disease', 'None')
        } else if (filter === 'healthy') {
            query = query.or('has_leaf.eq.false,disease.eq.None')
        }

        return await query
    },

    /**
     * Delete a diagnosis by ID (only if it belongs to the user)
     */
    async deleteById(diagnosisId, userId) {
        return await supabaseAdmin
            .from('diagnoses')
            .delete()
            .eq('id', diagnosisId)
            .eq('user_id', userId)
            .select()
    },

    /**
     * Update a diagnosis by ID (only if it belongs to the user)
     */
    async updateById(diagnosisId, userId, updates) {
        return await supabaseAdmin
            .from('diagnoses')
            .update(updates)
            .eq('id', diagnosisId)
            .eq('user_id', userId)
            .select()
    },

    /**
     * Delete all diagnoses for a user
     */
    async deleteAllByUserId(userId) {
        return await supabaseAdmin
            .from('diagnoses')
            .delete()
            .eq('user_id', userId)
    },
}

export default Diagnosis
