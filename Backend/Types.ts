export interface SurveyQuestion {
  id: number;
  name: string;
  description: string;
  type: 'rating' | 'starMatrix' | 'likert' | 'boolean' | 'multiSelect' | 'openEnded';
  positiveText?: string;
  negativeText?: string;
  options?: Array<{ id: number; label: string; value: string }>;
  answer?: string;
}

export interface SurveySection {
  id: number;
  name: string;
  description: string;
  questions: SurveyQuestion[];
}

export interface SurveyData {
  id: number;
  name: string;
  description: string;
  sections: SurveySection[];
}

export interface SurveyResponse {
  survey: SurveyData;
}

export interface FeedbackPayload {
  questionId: number;
  answer: string;
  ticketId: string;
  comment: string;
}

export interface FeedbackResponse {
  success: boolean;
  ticketId: number;
  customerId: number;
  isFinal: boolean;
}
