// Simplified Hugging Face chat completion test.
// ES6 module version. Run: node hf-test.js

import 'dotenv/config'
import { InferenceClient } from '@huggingface/inference'

if (!process.env.HF_TOKEN) {
    console.error('HF_TOKEN missing in .env')
    process.exit(1)
}

async function main() {
  try {
    const client = new InferenceClient(process.env.HF_TOKEN)
    
    // Test with image URL (replace with actual uploaded image in production)
    // Using a plant leaf with disease symptoms
    const testImageUrl = 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800'
    
    const response = await client.chatCompletion({
    //   model: 'Qwen/Qwen2.5-VL-72B-Instruct',
      model: "google/gemma-3-27b-it:nebius",
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analyze this image carefully. First, determine if it contains a plant leaf or leaves. If yes, identify any diseases or issues and recommend 3-4 concise treatment solutions in bullet points. If no leaf is detected, respond with "No plant leaf detected in image."'
            },
            {
              type: 'image_url',
              image_url: {
                url: testImageUrl
              }
            }
          ]
        },
      ],
      max_tokens: 500,
    })
    
    // Extract clean response for UI
    const aiMessage = response.choices[0].message
    const cleanContent = aiMessage.content.trim()
    
    // Detect if leaf was found
    const hasLeaf = !cleanContent.toLowerCase().includes('no plant leaf detected')
    
    // Structure data for UI consumption
    const uiReadyData = {
      success: true,
      data: {
        hasLeaf: hasLeaf,
        diagnosis: cleanContent,
        imageAnalyzed: true,
        metadata: {
          model: response.model,
          tokensUsed: response.usage?.total_tokens || 0,
          timestamp: new Date(response.created * 1000).toISOString(),
        }
      }
    }
    
    // Display for testing
    console.log('\n=== UI-Ready JSON Response ===')
    console.log(JSON.stringify(uiReadyData, null, 2))
    
    console.log('\n=== Raw Content (for display) ===')
    console.log(cleanContent)
    
  } catch (err) {
    // Error format for UI
    const errorResponse = {
      success: false,
      error: {
        message: err.message,
        code: err.code || 'AI_ERROR',
        timestamp: new Date().toISOString()
      }
    }
    console.error('\n=== Error Response ===')
    console.error(JSON.stringify(errorResponse, null, 2))
    process.exit(1)
  }
}main()