const { GoogleGenAI } = require('@google/genai');
const { supabase } = require('./supabase');

// Initialize Gemini SDK
// Note: We'll need the user to provide GEMINI_API_KEY in the .env file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateAndStoreQuestions(count = 5, difficulty = 'medium') {
  try {
    const prompt = `Generate ${count} unique IPL cricket trivia questions at ${difficulty} difficulty.
    Format the output EXACTLY as a JSON array of objects with the following keys:
    - question_text (string)
    - options (array of exactly 4 strings: ["Option A", "Option B", "Option C", "Option D"])
    - correct_answer (string, must exactly match one of the options)
    - category (string, one of: "player_stats", "records", "moments", "rules")
    
    Ensure the output is ONLY valid JSON, no markdown formatting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    let jsonString = response.text;
    // Clean up potential markdown formatting from the response
    if (jsonString.startsWith('\`\`\`json')) {
      jsonString = jsonString.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
    }

    const questions = JSON.parse(jsonString);

    // Add metadata for database insertion
    const dbQuestions = questions.map(q => ({
      ...q,
      difficulty,
      ai_generated: true,
      options: JSON.stringify(q.options) // Supabase expects JSON or text depending on schema, assuming text/json column
    }));

    // Insert into Supabase
    // Note: This requires the 'questions' table to be set up in Supabase
    const { data, error } = await supabase
      .from('questions')
      .insert(dbQuestions)
      .select();

    if (error) throw error;
    
    console.log(`Successfully generated and stored ${questions.length} questions.`);
    return data;
  } catch (error) {
    console.error('Error generating questions:', error);
    throw error;
  }
}

module.exports = { generateAndStoreQuestions };
