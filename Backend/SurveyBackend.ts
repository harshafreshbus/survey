import { SurveyResponse, FeedbackPayload, FeedbackResponse } from './Types';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL_CUSTOMER;

// Static ticket ID (as requested)
const STATIC_TICKET_ID = 'KEfWjiKJ9RhKEwOxIci';

/**
 * Fetch survey questions from the backend.
 * GET {{base_url_customer}}/tickets/{surveyId}/feedbackSurvey?ticketId={ticketId}
 */
// export async function fetchSurveyQuestions(surveyId: number = 2, ticketId: string): Promise<SurveyResponse> {
export async function fetchSurveyQuestions(surveyId: number = 2): Promise<SurveyResponse> {
  const url = `${BASE_URL}/tickets/${surveyId}/feedbackSurvey?ticketId=${STATIC_TICKET_ID}`;

  console.log('[GET Survey] URL:', url);

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();

  if (!response.ok) {
    console.error('[GET Survey] Error:', response.status, data);
    throw new Error(`Failed to fetch survey: ${response.status} ${response.statusText}`);
  }

  console.log('[GET Survey] Success');
  return data;
}

/**
 * Post a single question's answer to the backend.
 * POST {{base_url_customer}}/tickets/feedback
 */
export async function postFeedbackAnswer(
  questionId: number,
  answer: string,
  comment: string = ''
): Promise<FeedbackResponse> {
  const url = `${BASE_URL}/tickets/feedback`;

  const payload: FeedbackPayload = {
    questionId,
    answer,
    ticketId: STATIC_TICKET_ID,
    comment,
  };

  console.log('[POST Feedback] URL:', url);
  console.log('[POST Feedback] Payload:', JSON.stringify(payload));

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  console.log('[POST Feedback] Status:', response.status);
  console.log('[POST Feedback] Response:', JSON.stringify(data));

  if (!response.ok) {
    console.error('[POST Feedback] FAILED:', {
      status: response.status,
      responseBody: data,
      sentPayload: payload,
    });
    throw new Error(`Failed to post feedback: ${response.status} - ${JSON.stringify(data)}`);
  }

  return data;
}

export { STATIC_TICKET_ID };
