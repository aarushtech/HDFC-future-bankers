
import React from 'react';
import { Question, UserAnswer } from '../types';

interface ResultsProps {
  feedback: string;
  onRestart: () => void;
  questions: Question[];
  userAnswers: UserAnswer[];
}

const Results: React.FC<ResultsProps> = ({ feedback, onRestart, questions, userAnswers }) => {
  const formattedFeedback = feedback
    .split('\n')
    .map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <h3 key={index} className="text-xl font-bold text-gray-800 mt-4 mb-2">{line.replaceAll('**', '')}</h3>;
      }
      if (line.startsWith('* ')) {
        return <li key={index} className="ml-5 list-disc text-gray-600">{line.substring(2)}</li>;
      }
      return <p key={index} className="text-gray-600 mb-2">{line}</p>;
    });

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">Test Results & AI Feedback</h2>
      
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-2xl font-semibold text-blue-700 mb-4">Personalized Performance Analysis</h3>
        <div>{formattedFeedback}</div>
      </div>

      <div className="mt-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Your Answers</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {questions.map((q, index) => {
                const userAnswer = userAnswers[index]?.answer;
                const isCorrect = userAnswer === q.correctAnswer;
                return (
                    <div key={index} className="border border-gray-200 p-4 rounded-lg">
                        <p className="font-semibold text-gray-700">{index + 1}. {q.question}</p>
                        <p className={`mt-2 text-sm ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                            Your answer: <span className="font-bold">{userAnswer || 'Not answered'}</span>
                        </p>
                        {!isCorrect && q.correctAnswer && (
                            <p className="mt-1 text-sm text-blue-700">
                                Correct answer: <span className="font-bold">{q.correctAnswer}</span>
                            </p>
                        )}
                        {q.explanation && (
                            <p className="mt-1 text-sm text-gray-500 bg-gray-100 p-2 rounded">
                                <span className="font-semibold">Explanation:</span> {q.explanation}
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
      </div>

      <div className="text-center mt-8">
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 transition-all"
        >
          Take Another Test
        </button>
      </div>
    </div>
  );
};

export default Results;
