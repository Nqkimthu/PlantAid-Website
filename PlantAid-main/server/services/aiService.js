import { InferenceClient } from '@huggingface/inference'

/**
 * AI Service - handles plant disease analysis using Hugging Face API
 */
const AIService = {
    /**
     * Analyze a plant image for diseases
     * @param {string} imageUrl - URL of the image to analyze
     * @returns {Promise<object>} Parsed AI response
     */
    async analyzePlantImage(imageUrl) {
        if (!process.env.HF_TOKEN) {
            throw new Error('AI service not configured')
        }

        const client = new InferenceClient(process.env.HF_TOKEN)

        const response = await client.chatCompletion({
            model: 'google/gemma-3-27b-it:nebius',
            messages: [
                {
                    role: 'user',
                    content: [
                        {
                            type: 'text',
                            text: `
You are a plant disease detection expert. Analyze the provided image carefully.

STEP 1: Determine if the image contains a plant leaf or leaves.
STEP 2: If a leaf is detected, diagnose the most likely disease (if any).
STEP 3: Provide structured information about symptoms, treatment, and prevention.

OUTPUT FORMAT: Return ONLY valid JSON in the following structure:

{
    "hasLeaf": true | false,
    "message": "string or null",
    "diagnosis": {
        "disease": "string",
        "confidence": "number%",
        "severity": "Low" | "Medium" | "High" | "No severity"
    },
    "symptoms": ["string", "string"],
    "treatment": ["string", "string", "string"],
    "prevention": ["string", "string", "string"]
}

DISEASE OPTIONS (choose exactly one):
- "Anthracnose"
- "Bacterial Leaf Blight"
- "Bacterial Spot"
- "Black Rot"
- "Brown Spot"
- "Cercospora Leaf Spot"
- "Downy Mildew"
- "Early Blight"
- "Fire Blight"
- "Fusarium Wilt"
- "Gray Mold (Botrytis)"
- "Late Blight"
- "Leaf Curl"
- "Leaf Rust"
- "Mosaic Virus"
- "Nutrient Deficiency"
- "Powdery Mildew"
- "Root Rot"
- "Septoria Leaf Spot"
- "Southern Blight"
- "Target Spot"
- "Verticillium Wilt"
- "Yellow Leaf Curl Virus"
- "Healthy"
- "Unknown Disease"

RULES:

1. If hasLeaf is FALSE:
   - Set message to "No plant leaf detected in this image."
   - Set diagnosis to null
   - Set symptoms to ["This image does not contain a recognizable plant leaf."]
   - Set treatment to ["Please upload an image containing a plant leaf for diagnosis."]
   - Set prevention to ["Ensure your photo clearly shows plant leaves for accurate analysis."]

2. If hasLeaf is TRUE and plant is HEALTHY:
   - Set disease to "Healthy"
   - Set severity to "No severity"
   - Set confidence to appropriate percentage
   - Set symptoms to ["No disease symptoms detected.", "Plant appears to be in good health."]
   - Set treatment to ["Continue current care routine.", "Maintain regular watering schedule."]
   - Set prevention to ["Monitor regularly for early signs of disease.", "Ensure proper spacing between plants."]

3. If hasLeaf is TRUE and DISEASE is detected:
   - Set disease to the most likely disease name from the list
   - Set severity to "Low", "Medium", or "High" based on visible damage
   - Set confidence as percentage (e.g., "85%")
   - Provide 2-3 concise symptom descriptions in symptoms array
   - Provide 2-4 actionable treatment steps in treatment array
   - Provide 2-4 prevention tips in prevention array

FORMATTING:
- Each array item should be 1 concise sentence
- Do not use bullet points or numbering in the text
- Keep each item under 80 characters
- Use imperative language for treatment and prevention

OUTPUT ONLY THE JSON, NO OTHER TEXT.
                            `,
                        },
                        {
                            type: 'image_url',
                            image_url: {
                                url: imageUrl,
                            },
                        },
                    ],
                },
            ],
            max_tokens: 600,
        })

        const aiMessage = response.choices[0].message
        const cleanContent = aiMessage.content.trim()

        // Parse JSON response from AI
        let jsonString = cleanContent
        if (jsonString.includes('```json')) {
            jsonString = jsonString.replace(/```json\n?/g, '').replace(/```\n?/g, '')
        } else if (jsonString.includes('```')) {
            jsonString = jsonString.replace(/```\n?/g, '')
        }

        const parsedResponse = JSON.parse(jsonString.trim())

        // Structure response based on parsed JSON
        const hasLeaf = parsedResponse.hasLeaf === true
        const disease = parsedResponse.diagnosis?.disease || 'Unknown'
        const severity = disease === 'Healthy' ? 'No severity' : (parsedResponse.diagnosis?.severity || 'Unknown')

        return {
            hasLeaf: hasLeaf,
            message: parsedResponse.message || null,
            diagnosis: hasLeaf ? {
                disease: disease,
                confidence: parsedResponse.diagnosis?.confidence || '0%',
                severity: severity,
            } : null,
            symptoms: parsedResponse.symptoms || [],
            treatment: parsedResponse.treatment || [],
            prevention: parsedResponse.prevention || [],
            imageAnalyzed: true,
            metadata: {
                model: response.model,
                tokensUsed: response.usage?.total_tokens || 0,
                timestamp: new Date(response.created * 1000).toISOString(),
            },
        }
    },
}

export default AIService
