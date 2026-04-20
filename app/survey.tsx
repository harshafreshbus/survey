'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import NPSRating from '@/components/questions/NPSRating';
import StarMatrix from '@/components/questions/StarMatrix';
import LikertMatrix from '@/components/questions/LikertMatrix';
import BooleanQuestion from '@/components/questions/BooleanQuestion';
import MultiSelect from '@/components/questions/MultiSelect';
import OpenEnded from '@/components/questions/OpenEnded';
import ProgressBar from '@/components/ProgressBar';
import ThankYou from '@/components/ThankYou';
import { SurveyResponse } from '../Backend/Types';


const PAGES = [
  {
    pageNumber: 1,
    questions: [
      {
        id: 'q1',
        type: 'nps',
        title: 'How likely are you to recommend Freshbus to a friend or colleague?',
        scale: 'Scale: 0 (Not at all likely) → 10 (Extremely likely)',
      },
    ],
  },
  {
    pageNumber: 2,
    questions: [
      {
        id: 'q2',
        type: 'starMatrix',
        title: 'Rate each aspect of your journey',
        subtitle: '1 star = poor · 5 stars = excellent',
        items: [
          'Punctuality',
          'Comfort & seating',
          'Cleanliness',
          'Staff behaviour',
          'Onboard amenities',
          'Luggage handling',
          'Live Tracking',
          'Complimentary snacks',
          'Value for Money',
          'Safety',
        ],
      },
    ],
  },
  {
    pageNumber: 3,
    layout: 'vertical',
    questions: [
      {
        id: 'q3',
        type: 'likert',
        title: 'Please indicate how strongly you agree with the following statements about FreshBus',
        items: ['FreshBus is a trustworthy brand'],
      },
      {
        id: 'q4',
        type: 'likert',
        title: 'How would you rate the below bus operators on the scale of 1-5?',
        items: ['Freshbus', 'Nuego', 'Zingbus', 'Flixbus', 'Intrcity'],
      },
      {
        id: 'q5',
        type: 'boolean',
        title: 'Are you aware of Freshbus Instagram Handle?',
      },
    ],
  },
  {
    pageNumber: 4,
    questions: [
      {
        id: 'q6',
        type: 'multiSelect',
        title: 'What would make you choose Freshbus more often?',
        items: [
          'More routes to my destination',
          'Better departure or arrival timings',
          'Loyalty rewards or discount offers',
          'Better Real-time bus tracking on the app',
          'More pickup and drop-off points',
        ],
      },
    ],
  },
  {
    pageNumber: 5,
    layout: 'vertical',
    questions: [
      {
        id: 'q7',
        type: 'openEnded',
        title: 'What is one improvement you would suggest?',
      },
      {
        id: 'q8',
        type: 'openEnded',
        title: 'What is one thing you remember about Freshbus',
      },
    ],
  },
];

export default function Survey() {
  const [currentPage, setCurrentPage] = useState(0);
  const [responses, setResponses] = useState<SurveyResponse>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedResponses = localStorage.getItem('survey_responses');
      const savedPage = localStorage.getItem('survey_page');
      if (savedResponses) {
        try {
          setResponses(JSON.parse(savedResponses));
        } catch (e) {
          console.error('Failed to parse saved responses', e);
        }
      }
      if (savedPage) {
        setCurrentPage(parseInt(savedPage, 10));
      }
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && isInitialized) {
      localStorage.setItem('survey_responses', JSON.stringify(responses));
      localStorage.setItem('survey_page', currentPage.toString());
    }
  }, [responses, currentPage, isInitialized]);

  const handleNext = () => {
    if (currentPage < PAGES.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      setIsCompleted(true);
      localStorage.removeItem('survey_responses');
      localStorage.removeItem('survey_page');
    }
  };

  const handleResponse = (questionId: string, value: any) => {
    const newResponses = { ...responses, [questionId]: value };
    setResponses(newResponses);

    // Auto-advance logic
    const currentPageData = PAGES[currentPage];
    const allQuestionsAnswered = currentPageData.questions.every(q => {
      const resp = q.id === questionId ? value : responses[q.id as keyof SurveyResponse];
      
      if (q.type === 'starMatrix' || q.type === 'likert') {
        const matrixQ = q as any;
        // Case A: Question has only one item and stores a primitive value
        if (matrixQ.items.length === 1 && typeof resp === 'number') {
          return true;
        }
        
        // Case B: Matrix stores a Record of items
        if (!resp || typeof resp !== 'object') return false;
        return matrixQ.items.every((item: string) => (resp as any)[item] !== undefined);
      }
      return resp !== undefined && resp !== null && resp !== '';
    });

    // Auto-advance logic (only for specific types)
    const currentQuestion = currentPageData.questions.find(q => q.id === questionId);
    const isAutoAdvanceType = currentQuestion?.type === 'nps' || currentQuestion?.type === 'starMatrix' || currentQuestion?.type === 'likert' || currentQuestion?.type === 'boolean';
    
    if (isAutoAdvanceType && allQuestionsAnswered) {
      // Small delay for better UX
      setTimeout(() => {
        handleNext();
      }, 400);
    }
  };

  const handleContinue = () => {
    handleNext();
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const currentPageData = PAGES[currentPage];
  const progress = ((currentPage + 1) / PAGES.length) * 100;

  if (isCompleted) {
    return <ThankYou responses={responses} />;
  }

  // Helper to render a single question
  const renderQuestion = (question: any) => {
    switch (question.id) {
      case 'q1':
        return (
          <NPSRating
            value={responses.q1}
            onChange={(value) => handleResponse('q1', value)}
          />
        );
      case 'q2':
        return (
          <StarMatrix
            items={question.items}
            values={responses.q2 || {}}
            onChange={(values) => handleResponse('q2', values)}
          />
        );
      case 'q3':
        return (
          <LikertMatrix
            items={question.items}
            values={responses.q3 !== undefined ? { [question.items[0]]: responses.q3 } : {}}
            onChange={(values) => handleResponse('q3', values[question.items[0]])}
            withEmojis={true}
          />
        );
      case 'q4':
        return (
          <LikertMatrix
            items={question.items}
            values={responses.q4 || {}}
            onChange={(values) => handleResponse('q4', values)}
            withEmojis={true}
          />
        );
      case 'q5':
        return (
          <BooleanQuestion
            value={responses.q5}
            onChange={(value) => handleResponse('q5', value)}
          />
        );
      case 'q6':
        return (
          <MultiSelect
            items={question.items}
            values={responses.q6 || []}
            onChange={(values) => handleResponse('q6', values)}
            onNext={handleContinue}
          />
        );
      case 'q7':
        return (
          <OpenEnded
            value={responses.q7 || ''}
            onChange={(value) => handleResponse('q7', value)}
          />
        );
      case 'q8':
        return (
          <OpenEnded
            value={responses.q8 || ''}
            onChange={(value) => handleResponse('q8', value)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50" suppressHydrationWarning>
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-4 md:py-6">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-md p-5 md:p-8">
          {/* Two-Column Layout */}
          {currentPageData.layout === 'twoColumn' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
              {currentPageData.questions.map((question: any) => (
                <div
                  key={question.id}
                  className={`${
                    question.columnWidth === 'w-full'
                      ? 'lg:col-span-2'
                      : ''
                  }`}
                >
                  {/* Question Header */}
                  <div className="mb-4">
                    <h2 className="heading mb-1 leading-tight">
                      {question.title}
                    </h2>
                    {question.subtitle && (
                      <p className="subtitle opacity-80">
                        {question.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Question Content */}
                  <div className="mb-4 min-h-[120px]">
                    {renderQuestion(question)}
                  </div>
                </div>
              ))}
            </div>
          ) : currentPageData.layout === 'vertical' ? (
            // Vertical Layout (one below the other)
            <div className="space-y-3">
              {currentPageData.questions.map((question: any) => (
                <div key={question.id} className="pb-2 border-b border-gray-50 last:border-b-0">
                  {/* Question Header */}
                  <div className="mb-2">
                    <h2 className="heading mb-1 leading-tight">
                      {question.title}
                    </h2>
                    {question.subtitle && (
                      <p className="subtitle opacity-80">
                        {question.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Question Content */}
                  <div className="mb-4 min-h-[120px]">
                    {renderQuestion(question)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Single-Column Layout
            <div>
              {currentPageData.questions.map((question: any) => (
                <div key={question.id}>
                  {/* Question Header */}
                  <div className="mb-4 text-center md:text-left">
                    <h2 className="heading mb-2 leading-tight">
                      {question.title}
                    </h2>
                    {question.subtitle && (
                      <p className="subtitle mb-1">
                        {question.subtitle}
                      </p>
                    )}
                    {question.scale && (
                      <p className="subtitle border-l-4 border-blue-500 pl-3 italic bg-blue-50/50 py-1.5 rounded">
                        {question.scale}
                      </p>
                    )}
                  </div>

                  {/* Question Content */}
                  <div className="mb-4 min-h-[120px] flex items-center justify-center">
                    {renderQuestion(question)}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Submit Button for the final page */}
          {currentPage === PAGES.length - 1 && (
            <div className="flex justify-center mt-8">
              <button 
                onClick={() => handleNext()}
                className="bg-blue-600 text-white px-12 py-3 rounded-full text-lg font-extrabold shadow-lg hover:bg-blue-700 hover:scale-110 active:scale-95 transition-all"
              >
                Submit Survey
              </button>
            </div>
          )}

          {/* Progress Bar moved up for better visibility in small layout */}
          <div className="mt-4 pt-4 border-t border-gray-50">
            <ProgressBar progress={progress} current={currentPage + 1} total={PAGES.length} />
          </div>
        </div>
      </main>
    </div>
  );
}
