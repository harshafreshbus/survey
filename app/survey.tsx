'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import NPSRating from '@/components/questions/NPSRating';
import StarMatrix from '@/components/questions/StarMatrix';
import LikertMatrix from '@/components/questions/LikertMatrix';
import BooleanQuestion from '@/components/questions/BooleanQuestion';
import MultiSelect from '@/components/questions/MultiSelect';
import OpenEnded from '@/components/questions/OpenEnded';
import ProgressBar from '@/components/ProgressBar';
import ThankYou from '@/components/ThankYou';
import { SurveySection, SurveyQuestion } from '../Backend/Types';
import { fetchSurveyQuestions, postFeedbackAnswer } from '../Backend/SurveyBackend';

export default function Survey() {
  const [sections, setSections] = useState<SurveySection[]>([]);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  // Stores answers keyed by question ID (number)
  const [responses, setResponses] = useState<Record<number, any>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch survey questions from backend
  useEffect(() => {
    async function loadSurvey() {
      try {
        setIsLoading(true);
        const data = await fetchSurveyQuestions();
        // Filter out sections with no questions
        const activeSections = data.survey.sections.filter(
          (section) => section.questions.length > 0
        );
        setSections(activeSections);
        setError(null);
      } catch (err: any) {
        console.error('Failed to load survey:', err);
        setError(err.message || 'Failed to load survey questions');
      } finally {
        setIsLoading(false);
      }
    }
    loadSurvey();
  }, []);

  // Load saved state from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && sections.length > 0) {
      // Check if survey was already completed (Commented out as requested)

      // const isSurveyCompleted = localStorage.getItem('survey_completed');
      // if (isSurveyCompleted === 'true') {
      //   setIsCompleted(true);
      //   setIsLoading(false);
      //   return;
      // }


      const savedResponses = localStorage.getItem('survey_responses');
      const savedSectionId = localStorage.getItem('survey_section_id');
      if (savedResponses) {
        try {
          setResponses(JSON.parse(savedResponses));
        } catch (e) {
          console.error('Failed to parse saved responses', e);
        }
      }
      if (savedSectionId) {
        const idx = sections.findIndex((s) => s.id === parseInt(savedSectionId, 10));
        if (idx >= 0) setCurrentSectionIndex(idx);
      }
      setIsInitialized(true);
    }
  }, [sections]);

  // Save to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && isInitialized && sections.length > 0) {
      localStorage.setItem('survey_responses', JSON.stringify(responses));
      localStorage.setItem('survey_section_id', sections[currentSectionIndex]?.id.toString());
    }
  }, [responses, currentSectionIndex, isInitialized, sections]);

  const handleNext = useCallback(() => {
    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
    } else {
      setIsCompleted(true);
      localStorage.removeItem('survey_responses');
      localStorage.removeItem('survey_section_id');
      // Mark as completed in localStorage (Commented out as requested)
      // localStorage.setItem('survey_completed', 'true');
    }
  }, [currentSectionIndex, sections.length]);

  const handlePrevious = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  // Post answer to backend for a single question
  const postAnswer = async (questionId: number, answer: string) => {
    try {
      const result = await postFeedbackAnswer(questionId, answer);
      console.log('Feedback posted:', result);
      if (result.isFinal) {
        setIsCompleted(true);
        localStorage.removeItem('survey_responses');
        localStorage.removeItem('survey_section_id');
        // Mark as completed in localStorage (Commented out as requested)
        // localStorage.setItem('survey_completed', 'true');
      }
    } catch (err) {
      console.error('Failed to post feedback:', err);
    }
  };

  // Handle response for a single question (by question ID)
  const handleQuestionResponse = useCallback((questionId: number, value: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
    // Post the answer to backend
    const answerStr = typeof value === 'string' ? value : String(value);
    postAnswer(questionId, answerStr);
  }, []);

  // Handle starMatrix / likert: receives Record<string, number> keyed by item name.
  // We need to figure out which question changed and post its answer.
  const handleMatrixResponse = useCallback(
    (sectionQuestions: SurveyQuestion[], newValues: Record<string, number>) => {
      // Find which question changed by comparing with current responses
      sectionQuestions.forEach((q) => {
        const newVal = newValues[q.name];
        if (newVal !== undefined && newVal !== responses[q.id]) {
          // Post only the changed answer
          postAnswer(q.id, String(newVal));
        }
      });

      // Update state
      const updatedResponses: Record<number, any> = {};
      sectionQuestions.forEach((q) => {
        if (newValues[q.name] !== undefined) {
          updatedResponses[q.id] = newValues[q.name];
        }
      });
      setResponses((prev) => ({ ...prev, ...updatedResponses }));
    },
    [responses]
  );

  // Handle multiSelect: receives string[] of selected option values
  const handleMultiSelectResponse = useCallback(
    (questionId: number, values: string[]) => {
      setResponses((prev) => ({ ...prev, [questionId]: values }));
      // Post as comma-separated string
      const answerStr = values.join(',');
      postAnswer(questionId, answerStr);
    },
    []
  );

  // Check if all questions in the current section are answered
  const areAllSectionQuestionsAnswered = useCallback(
    (section: SurveySection, currentResponses: Record<number, any>): boolean => {
      return section.questions.every((q) => {
        const resp = currentResponses[q.id];
        if (resp === undefined || resp === null || resp === '') return false;
        return true;
      });
    },
    []
  );

  // Auto-advance after response
  useEffect(() => {
    if (!isInitialized || sections.length === 0) return;
    const currentSection = sections[currentSectionIndex];
    if (!currentSection) return;

    // Only auto-advance for certain question types
    const hasOnlyAutoAdvanceTypes = currentSection.questions.every(
      (q) => q.type === 'rating' || q.type === 'starMatrix' || q.type === 'likert' || q.type === 'boolean'
    );

    if (hasOnlyAutoAdvanceTypes && areAllSectionQuestionsAnswered(currentSection, responses)) {
      const timeout = setTimeout(() => {
        handleNext();
      }, 400);
      return () => clearTimeout(timeout);
    }
  }, [responses, currentSectionIndex, isInitialized, sections, areAllSectionQuestionsAnswered, handleNext]);

  // --- Rendering ---

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50" suppressHydrationWarning>
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-4 md:py-6">
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-md p-5 md:p-8 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
              <div className="h-32 bg-gray-100 rounded"></div>
            </div>
            <p className="mt-4 text-gray-500 font-medium">Loading survey...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50" suppressHydrationWarning>
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-4 md:py-6">
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-md p-5 md:p-8 text-center">
            <p className="text-red-500 font-bold text-lg">⚠️ {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-all"
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (isCompleted) {
    return <ThankYou />;
  }

  if (sections.length === 0) return null;

  const currentSection = sections[currentSectionIndex];
  const progress = ((currentSectionIndex + 1) / sections.length) * 100;

  // Determine layout for a section based on its question types
  const getLayout = (section: SurveySection): string => {
    const types = section.questions.map((q) => q.type);
    const hasMixed = new Set(types).size > 1;
    // If section has mixed types or multiple likerts, use vertical layout
    if (hasMixed) return 'vertical';
    return 'default';
  };

  const layout = getLayout(currentSection);

  // Build component items from section questions for matrix types
  const getStarMatrixItems = (questions: SurveyQuestion[]) =>
    questions.filter((q) => q.type === 'starMatrix').map((q) => q.name);

  const getStarMatrixValues = (questions: SurveyQuestion[]) => {
    const values: Record<string, number> = {};
    questions
      .filter((q) => q.type === 'starMatrix')
      .forEach((q) => {
        if (responses[q.id] !== undefined) {
          values[q.name] = responses[q.id];
        }
      });
    return values;
  };

  const getLikertItems = (questions: SurveyQuestion[]) =>
    questions.filter((q) => q.type === 'likert').map((q) => q.name);

  const getLikertValues = (questions: SurveyQuestion[]) => {
    const values: Record<string, number> = {};
    questions
      .filter((q) => q.type === 'likert')
      .forEach((q) => {
        if (responses[q.id] !== undefined) {
          values[q.name] = responses[q.id];
        }
      });
    return values;
  };

  const getMultiSelectItems = (question: SurveyQuestion) =>
    question.options?.map((opt) => opt.value) || [];

  // Render questions for a section, grouped by type
  const renderSectionQuestions = (section: SurveySection) => {
    const starMatrixQuestions = section.questions.filter((q) => q.type === 'starMatrix');
    const likertQuestions = section.questions.filter((q) => q.type === 'likert');
    const booleanQuestions = section.questions.filter((q) => q.type === 'boolean');
    const ratingQuestions = section.questions.filter((q) => q.type === 'rating');
    const multiSelectQuestions = section.questions.filter((q) => q.type === 'multiSelect');
    const openEndedQuestions = section.questions.filter((q) => q.type === 'openEnded');

    const rendered: React.JSX.Element[] = [];

    // Rating (NPS) questions
    ratingQuestions.forEach((q) => {
      rendered.push(
        <div key={q.id}>
          <div className="mb-4 text-center md:text-left">
            <h2 className="heading mb-2 leading-tight">{q.name}</h2>
            {q.description && (
              <p className="subtitle border-l-4 border-blue-500 pl-3 italic bg-blue-50/50 py-1.5 rounded">
                {q.description}
              </p>
            )}
          </div>
          <div className="mb-4 min-h-[120px] flex items-center justify-center">
            <NPSRating
              value={responses[q.id]}
              onChange={(value) => handleQuestionResponse(q.id, value)}
            />
          </div>
        </div>
      );
    });

    // StarMatrix questions (grouped together)
    if (starMatrixQuestions.length > 0) {
      rendered.push(
        <div key={`star-${section.id}`}>
          <div className="mb-4 text-center md:text-left">
            <h2 className="heading mb-2 leading-tight">{section.name}</h2>
            {section.description && (
              <p className="subtitle opacity-80">{section.description}</p>
            )}
          </div>
          <div className="mb-4 min-h-[120px]">
            <StarMatrix
              items={getStarMatrixItems(starMatrixQuestions)}
              values={getStarMatrixValues(starMatrixQuestions)}
              onChange={(values) => handleMatrixResponse(starMatrixQuestions, values)}
            />
          </div>
        </div>
      );
    }

    // Likert questions (grouped together)
    if (likertQuestions.length > 0) {
      // Split likert: if first question is "FreshBus is a trustworthy brand", show it with section name
      const firstLikert = likertQuestions[0];
      const restLikert = likertQuestions.slice(1);

      rendered.push(
        <div key={`likert-first-${section.id}`} className="pb-2 border-b border-gray-50">
          <div className="mb-2">
            <h2 className="heading mb-1 leading-tight">{section.description}</h2>
          </div>
          <div className="mb-4 min-h-[120px]">
            <LikertMatrix
              items={[firstLikert.name]}
              values={
                responses[firstLikert.id] !== undefined
                  ? { [firstLikert.name]: responses[firstLikert.id] }
                  : {}
              }
              onChange={(values) => {
                handleQuestionResponse(firstLikert.id, values[firstLikert.name]);
              }}
              withEmojis={true}
            />
          </div>
        </div>
      );

      // Rest of likerts as a group
      if (restLikert.length > 0) {
        rendered.push(
          <div key={`likert-rest-${section.id}`} className="pb-2 border-b border-gray-50">
            <div className="mb-2">
              <h2 className="heading mb-1 leading-tight">
                How would you rate the below bus operators on the scale of 1-5?
              </h2>
            </div>
            <div className="mb-4 min-h-[120px]">
              <LikertMatrix
                items={getLikertItems(restLikert)}
                values={getLikertValues(restLikert)}
                onChange={(values) => handleMatrixResponse(restLikert, values)}
                withEmojis={true}
              />
            </div>
          </div>
        );
      }
    }

    // Boolean questions
    booleanQuestions.forEach((q) => {
      rendered.push(
        <div key={q.id} className="pb-2 border-b border-gray-50 last:border-b-0">
          <div className="mb-2">
            <h2 className="heading mb-1 leading-tight">{q.name}</h2>
          </div>
          <div className="mb-4 min-h-[120px]">
            <BooleanQuestion
              value={responses[q.id]}
              onChange={(value) => handleQuestionResponse(q.id, value)}
            />
          </div>
        </div>
      );
    });

    // MultiSelect questions
    multiSelectQuestions.forEach((q) => {
      rendered.push(
        <div key={q.id}>
          <div className="mb-4 text-center md:text-left">
            <h2 className="heading mb-2 leading-tight">{q.name}</h2>
            {q.description && q.description !== 'checkbox' && (
              <p className="subtitle opacity-80">{q.description}</p>
            )}
          </div>
          <div className="mb-4 min-h-[120px]">
            <MultiSelect
              items={getMultiSelectItems(q)}
              values={responses[q.id] || []}
              onChange={(values) => handleMultiSelectResponse(q.id, values)}
              onNext={handleNext}
            />
          </div>
        </div>
      );
    });

    // OpenEnded questions
    if (openEndedQuestions.length > 0) {
      rendered.push(
        <div key={`open-group-${section.id}`} className="space-y-6">
          {/* Show section header if it's the Suggestions section */}
          {/* {section.questions.length > 1 && (
            <div className="mb-4 text-center md:text-left">
              <h2 className="heading mb-1 leading-tight">{section.name}</h2>
              {section.description && (
                <p className="subtitle opacity-80">{section.description}</p>
              )}
            </div>
          )} */}
          {openEndedQuestions.map((q) => (
            <div key={q.id} className="pb-4 border-b border-gray-50 last:border-b-0">
              <div className="mb-2">
                <h2 className="heading mb-1 leading-tight">{q.name}</h2>
              </div>
              <div className="mb-4 min-h-[120px]">
                <OpenEnded
                  value={responses[q.id] || ''}
                  onChange={(value) => handleQuestionResponse(q.id, value)}
                />
              </div>
            </div>
          ))}
        </div>
      );
    }

    return rendered;
  };

  // Determine if the section should use the vertical layout
  const isVerticalLayout = layout === 'vertical';

  // Check if we're on the last section (for submit button)
  const isLastSection = currentSectionIndex === sections.length - 1;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6]" suppressHydrationWarning>
      <Header />

      <main className="flex-1 flex flex-col items-center p-4 md:px-6 py-8 md:py-12 overflow-y-auto">
        <div className="w-full max-w-[450px] bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-8">
          {isVerticalLayout ? (
            <div className="space-y-4">
              {renderSectionQuestions(currentSection)}
            </div>
          ) : (
            <div>
              {renderSectionQuestions(currentSection)}
            </div>
          )}

          {/* Submit Button for the final page */}
          {isLastSection && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => handleNext()}
                className="bg-blue-600 text-white px-10 py-2.5 rounded-full text-base font-bold shadow-sm hover:bg-blue-700 transition-colors"
              >
                Submit Survey
              </button>
            </div>
          )}

          {/* Progress Bar */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <ProgressBar progress={progress} current={currentSectionIndex + 1} total={sections.length} />
          </div>
        </div>
      </main>
    </div>
  );
}
