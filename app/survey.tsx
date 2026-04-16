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

const QUESTIONS = [
  {
    id: 'q1',
    type: 'nps',
    title: 'How likely are you to recommend Freshbus to a friend or colleague?',
    scale: 'Scale: 0 (Not at all likely) → 10 (Extremely likely)',
  },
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
  {
    id: 'q3',
    type: 'likert',
    title: 'Please indicate how strongly you agree with the following statements about FreshBus',
    subtitle: '1 = Strongly Disagree · 5 = Strongly Agree',
    items: ['FreshBus is a trustworthy brand'],
  },
  {
    id: 'q4',
    type: 'likert',
    title: 'How would you rate the below bus operators on the scale of 1-5?',
    subtitle: '1 = Strongly disagree · 5 = Strongly agree',
    items: ['Freshbus', 'Nuego', 'Zingbus', 'Flixbus', 'Intrcity'],
  },
  {
    id: 'q5',
    type: 'boolean',
    title: 'Are you aware of Freshbus Instagram Handle?',
  },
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
];

export default function Survey() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<SurveyResponse>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleResponse = (questionId: string, value: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const question = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  if (isCompleted) {
    return <ThankYou responses={responses} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6 md:p-12">
          {/* Question Header */}
          <div className="mb-6 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
              {question.title}
            </h2>
            {question.subtitle && (
              <p className="text-gray-500 text-sm md:text-base font-medium opacity-80">{question.subtitle}</p>
            )}
            {question.scale && (
              <p className="text-gray-500 text-base md:text-lg">{question.scale}</p>
            )}
          </div>

          {/* Question Content */}
          <div className="mb-8 min-h-[180px] flex items-center justify-center">
            {question.id === 'q1' && (
              <NPSRating
                value={responses.q1}
                onChange={(value) => handleResponse('q1', value)}
              />
            )}
            {question.id === 'q2' && (
              <StarMatrix
                items={question.items}
                values={responses.q2 || {}}
                onChange={(values) => handleResponse('q2', values)}
              />
            )}
            {question.id === 'q3' && (
              <LikertMatrix
                items={question.items}
                values={responses.q3 !== undefined ? { [question.items[0]]: responses.q3 } : {}}
                onChange={(values) =>
                  handleResponse('q3', values[question.items[0]])
                }
              />
            )}
            {question.id === 'q4' && (
              <LikertMatrix
                items={question.items}
                values={responses.q4 || {}}
                onChange={(values) => handleResponse('q4', values)}
              />
            )}
            {question.id === 'q5' && (
              <BooleanQuestion
                value={responses.q5}
                onChange={(value) => handleResponse('q5', value)}
              />
            )}
            {question.id === 'q6' && (
              <MultiSelect
                items={question.items}
                values={responses.q6 || []}
                onChange={(values) => handleResponse('q6', values)}
              />
            )}
            {question.id === 'q7' && (
              <OpenEnded
                value={responses.q7 || ''}
                onChange={(value) => handleResponse('q7', value)}
              />
            )}
            {question.id === 'q8' && (
              <OpenEnded
                value={responses.q8 || ''}
                onChange={(value) => handleResponse('q8', value)}
              />
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-4 mb-10">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex-1 px-6 py-3 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-base"
            >
              Previous
            </button>
            <button
              onClick={handleNext}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-base"
            >
              {currentQuestion === QUESTIONS.length - 1 ? 'Submit' : 'Next'}
            </button>
          </div>

          {/* Progress Bar */}
          <ProgressBar progress={progress} current={currentQuestion + 1} total={QUESTIONS.length} />
        </div>
      </main>
    </div>
  );
}
