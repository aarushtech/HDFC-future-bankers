
import { GoogleGenAI, Type } from "@google/genai";
import { Section, Question, UserAnswer } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getPromptAndSchema = (section: Section): { prompt: string, schema: any } => {
  const baseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        options: { type: Type.ARRAY, items: { type: Type.STRING } },
        correctAnswer: { type: Type.STRING, description: "The correct option text." },
        explanation: { type: Type.STRING, description: "A brief explanation for the correct answer." }
      },
      required: ['question', 'options', 'correctAnswer', 'explanation']
    }
  };

  switch (section) {
    case Section.English:
      return {
        prompt: `Generate 5 high-quality, multiple-choice questions for the English Language section of a banking entrance exam. Topics should cover: Verb, noun, articles, adverbs, subject-verb agreement, tenses, reading comprehension, and vocabulary. Ensure options are plausible.`,
        schema: baseSchema
      };
    case Section.LogicalQuantitative:
      return {
        prompt: `Generate 5 high-quality, multiple-choice questions for the Logical & Quantitative Ability section of a banking entrance exam. Topics should cover: blood relations, coding-decoding, percentages, profit and loss, and time and distance. Ensure options are plausible.`,
        schema: baseSchema
      };
    case Section.Personality:
      return {
        prompt: `Generate 5 multiple-choice psychometric questions for a banking personality test. These should assess work ethic, resilience, and interpersonal skills. For 'correctAnswer', provide the most desirable trait for a customer-facing banking role. The 'explanation' should justify why that trait is desirable.`,
        schema: baseSchema
      };
    case Section.SalesAptitude:
      return {
        prompt: `Generate 5 scenario-based, multiple-choice questions for a Sales Aptitude test for a Personal Banker role. These should gauge customer engagement, persuasion, and problem-solving skills. The 'correctAnswer' should be the most professional and effective action. The 'explanation' should detail why it's the best approach.`,
        schema: baseSchema
      };
    default:
      throw new Error("Invalid section provided");
  }
};

export const generateMockTest = async (section: Section): Promise<Question[]> => {
  const { prompt, schema } = getPromptAndSchema(section);
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const questions = JSON.parse(jsonText);
    return questions as Question[];
  } catch (error) {
    console.error(`Error generating test for section ${section}:`, error);
    throw new Error(`Failed to generate test questions for ${section}. The response from the AI may not be valid JSON.`);
  }
};

export const getFeedback = async (section: Section, questions: Question[], userAnswers: UserAnswer[]): Promise<string> => {
  const prompt = `
    A candidate for a banking job has just completed a mock test for the "${section}" section.
    Based on their answers provided below, please provide personalized, constructive feedback.
    
    Analyze their performance, highlighting potential strengths and areas for improvement.
    Keep the feedback encouraging, professional, and actionable. Structure it with a clear heading and bullet points.
    
    Questions and Candidate's Answers:
    ${JSON.stringify({ questions: questions.map(q => q.question), userAnswers }, null, 2)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error(`Error getting feedback for section ${section}:`, error);
    throw new Error(`Failed to get feedback for ${section}.`);
  }
};
