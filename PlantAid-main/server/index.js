import 'dotenv/config'
import express from 'express'
import cors from 'cors'

// Import route modules
import authRoutes from './routes/authRoutes.js'
import diagnosisRoutes from './routes/diagnosisRoutes.js'

const app = express()

// Health check endpoint for Vercel
app.get('/', (req, res) => {
    res.status(200).json({ message: 'PlantAid API server is running.' })
})

// Parse JSON and form bodies
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Enable CORS for frontend
const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map(o => o.trim())
app.use(cors({ origin: allowedOrigins }))

// API health check
app.get('/api', (req, res) => {
    res.send('Hello World')
})

// Mount routes
app.use('/api/auth', authRoutes)
app.use('/api/diagnose', diagnosisRoutes)
app.use('/api/diagnoses', diagnosisRoutes)

// Only start listener locally (Vercel provides its own handler)
if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        console.log(`Server running locally on http://localhost:${PORT}`)
    })
}

export default app