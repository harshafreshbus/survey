'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import NPSRating from '@/components/questions/NPSRating';
import StarMatrix from '@/components/questions/StarMatrix';
import LikertMatrix from '@/components/questions/LikertMatrix';
import BooleanQuestion from '@/components/questions/BooleanQuestion';
import MultiSelect from '@/components/questions/MultiSelect';
import OpenEnded from '@/components/questions/OpenEnded';
import ProgressBar from '@/components/ProgressBar';
import ThankYou from '@/components/ThankYou';

interface SurveyResponse {
  q1?: number;
  q2?: Record<string, number>;
  q3?: number;
  q4?: Record<string, number>;
  q5?: string;
  q6?: string[];
  q7?: string;
  q8?: string;
}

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

  const handleResponse = (questionId: string, value: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentPage < PAGES.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      setIsCompleted(true);
    }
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

      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-8 md:p-16">
          {/* Two-Column Layout */}
          {currentPageData.layout === 'twoColumn' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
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
                  <div className="mb-8">
                    <h2 className="heading text-xl md:text-2xl text-gray-900 mb-3 leading-tight">
                      {question.title}
                    </h2>
                    {question.subtitle && (
                      <p className="subtitle text-base md:text-lg">
                        {question.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Question Content */}
                  <div className="mb-6 min-h-[200px]">
                    {renderQuestion(question)}
                  </div>
                </div>
              ))}
            </div>
          ) : currentPageData.layout === 'vertical' ? (
            // Vertical Layout (one below the other)
            <div className="space-y-12">
              {currentPageData.questions.map((question: any) => (
                <div key={question.id} className="pb-8 border-b border-gray-200 last:border-b-0">
                  {/* Question Header */}
                  <div className="mb-8">
                    <h2 className="heading text-xl md:text-2xl text-gray-900 mb-3 leading-tight">
                      {question.title}
                    </h2>
                    {question.subtitle && (
                      <p className="subtitle text-base md:text-lg">
                        {question.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Question Content */}
                  <div className="mb-6 min-h-[200px]">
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
                  <div className="mb-8 text-center md:text-left">
                    <h2 className="heading text-2xl md:text-3xl text-gray-900 mb-3 leading-tight">
                      {question.title}
                    </h2>
                    {question.subtitle && (
                      <p className="subtitle text-lg md:text-xl mb-2">
                        {question.subtitle}
                      </p>
                    )}
                    {question.scale && (
                      <p className="subtitle text-lg md:text-xl">
                        {question.scale}
                      </p>
                    )}
                  </div>

                  {/* Question Content */}
                  <div className="mb-8 min-h-[200px] flex items-center justify-center">
                    {renderQuestion(question)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-4 mt-12">
            <button
              onClick={handlePrevious}
              disabled={currentPage === 0}
              className="flex-1 px-8 py-4 bg-gray-300 text-gray-800 rounded-xl font-bold text-lg hover:bg-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              onClick={handleNext}
              className="flex-1 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              {currentPage === PAGES.length - 1 ? 'Submit' : 'Next'}
            </button>
          </div>

          {/* Progress Bar */}
          <ProgressBar progress={progress} current={currentPage + 1} total={PAGES.length} />
        </div>
      </main>
    </div>
  );
}
