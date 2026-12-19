const OLLAMA_API_URL = 'http://localhost:11434/api/generate';

export interface AIResponse {
    response: string;
    done: boolean;
}

export const aiService = {
    async generateResponse(prompt: string, model: string = 'qwen2.5:7b'): Promise<string> {
        try {
            const response = await fetch(OLLAMA_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model,
                    prompt,
                    stream: false,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to connect to AI server');
            }

            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('AI Service Error:', error);
            throw error;
        }
    },

    async generateQuiz(word: string, model: string = 'qwen2.5:7b'): Promise<string> {
        const prompt = `Create a multiple-choice quiz for the word "${word}" in Japanese and English context. 
    Format: JSON. 
    {
      "question": "question text",
      "options": ["A", "B", "C", "D"],
      "answer": "correct option",
      "explanation": "explanation"
    }`;
        return this.generateResponse(prompt, model);
    },

    async correctGrammar(sentence: string, model: string = 'qwen2.5:7b'): Promise<string> {
        const prompt = `Correct the grammar of this Japanese/English sentence and explain why: "${sentence}"`;
        return this.generateResponse(prompt, model);
    },


    async generateLevelTest(lang: 'english' | 'japanese', currentLevel: string = 'beginner', model: string = 'qwen2.5:7b'): Promise<string> {
        const prompt = `Generate a single multiple-choice question to test the user's ${lang} proficiency. 
        The difficulty should be appropriate for a ${currentLevel} level learner.
        
        The output must be a valid JSON object with NO markdown formatting, NO backticks, and NO explanations outside the JSON.
        
        Required JSON Format:
        {
          "question": "The question text in ${lang}",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "answer": "The correct option string (e.g. Option B)",
          "explanation": "Explanation in Korean (한국어)"
        }`;

        return this.generateResponse(prompt, model);
    },

    async generateDailyQuest(level: string, interests: string[] = [], model: string = 'qwen2.5:7b'): Promise<string> {
        const topics = interests.length > 0 ? interests.join(', ') : 'general daily life or travel';
        const prompt = `Generate a daily study quest for a "${level}" level user learning English (or Japanese context if specified, but default English for now).
        Topics: ${topics}.
        
        The output must be a valid JSON object with NO markdown formatting.
        
        Required JSON Format:
        {
          "words": [
            { "word": "word1", "meaning": "meaning in Korean", "exampleSentence": "example sentence", "exampleTranslation": "example translation in Korean" },
            { "word": "word2", "meaning": "meaning in Korean", "exampleSentence": "example sentence", "exampleTranslation": "example translation in Korean" },
            { "word": "word3", "meaning": "meaning in Korean", "exampleSentence": "example sentence", "exampleTranslation": "example translation in Korean" }
          ],
          "reading": {
            "title": "Title of the passage",
            "content": "A short reading passage (3-5 sentences) using the words above.",
            "translation": "Korean translation of the passage"
          },
          "dialogue": [
            { "speaker": "A", "text": "Line 1 using words", "translation": "Korean translation" },
            { "speaker": "B", "text": "Line 2 response", "translation": "Korean translation" }
          ]
        }`;

        return this.generateResponse(prompt, model);
    }
};
