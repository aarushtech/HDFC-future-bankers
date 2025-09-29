
import React, { useState, useCallback } from 'react';
import { Section, Question, UserAnswer } from './types';
import { generateMockTest, getFeedback } from './services/geminiService';
import Header from './components/Header';
import SectionSelector from './components/SectionSelector';
import QuestionCard from './components/QuestionCard';
import Results from './components/Results';
import Loader from './components/Loader';
import Error from './components/Error';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSelectSection = useCallback(async (section: Section) => {
    setIsLoading(true);
    setError(null);
    setCurrentSection(section);
    try {
      const generatedQuestions = await generateMockTest(section);
      setQuestions(generatedQuestions);
      setUserAnswers(new Array(generatedQuestions.length).fill(null));
    } catch (err) {
      console.error('Error generating mock test:', err);
      setError('Failed to generate the test. Please check your API key and try again.');
      setCurrentSection(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAnswerSelect = (questionIndex: number, answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = { question: questions[questionIndex].question, answer };
    setUserAnswers(newAnswers);
  };

  const handleSubmitTest = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (currentSection) {
        const aiFeedback = await getFeedback(currentSection, questions, userAnswers);
        setFeedback(aiFeedback);
        setShowResults(true);
      }
    } catch (err) {
      console.error('Error getting feedback:', err);
      setError('Failed to get feedback from the AI. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [currentSection, questions, userAnswers]);

  const handleRestart = () => {
    setCurrentSection(null);
    setQuestions([]);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setFeedback('');
    setError(null);
  };

  const renderContent = () => {
    if (isLoading) return <Loader />;
    if (error) return <Error message={error} onRetry={handleRestart} />;
    if (showResults) return <Results feedback={feedback} onRestart={handleRestart} questions={questions} userAnswers={userAnswers} />;
    if (questions.length > 0) {
      return (
        <QuestionCard
          question={questions[currentQuestionIndex]}
          questionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          onAnswerSelect={handleAnswerSelect}
          selectedAnswer={userAnswers[currentQuestionIndex]?.answer}
          onNext={() => setCurrentQuestionIndex(prev => Math.min(prev + 1, questions.length - 1))}
          onPrev={() => setCurrentQuestionIndex(prev => Math.max(prev - 1, 0))}
          onSubmit={handleSubmitTest}
        />
      );
    }
    return <SectionSelector onSelectSection={handleSelectSection} />;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <Header />
      <main className="w-full max-w-4xl mx-auto mt-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
