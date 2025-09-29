
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswerSelect: (questionIndex: number, answer: string) => void;
  selectedAnswer?: string;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionIndex,
  totalQuestions,
  onAnswerSelect,
  selectedAnswer,
  onNext,
  onPrev,
  onSubmit,
}) => {
  const progressPercentage = ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full animate-fade-in">
      {/* Progress Bar */}
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-base font-medium text-blue-700">Question {questionIndex + 1} of {totalQuestions}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>

      {/* Question */}
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 my-6">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-4">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          return (
            <button
              key={index}
              onClick={() => onAnswerSelect(questionIndex, option)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 text-gray-700
                ${isSelected 
                  ? 'bg-blue-100 border-blue-500 ring-2 ring-blue-300' 
                  : 'bg-white border-gray-300 hover:bg-gray-100 hover:border-gray-400'
                }`}
            >
              <span className={`font-medium ${isSelected ? 'text-blue-800' : 'text-gray-800'}`}>{option}</span>
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={onPrev}
          disabled={questionIndex === 0}
          className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-sm hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        {questionIndex === totalQuestions - 1 ? (
          <button
            onClick={onSubmit}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all"
          >
            Finish & See Results
          </button>
        ) : (
          <button
            onClick={onNext}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
