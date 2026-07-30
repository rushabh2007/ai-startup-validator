import { ValidationReport } from '../types';

export interface ValidationParams {
  idea: string;
  industry: string;
  region: string;
  targetStage: string;
}

export interface ChatMessageParam {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatResponse {
  reply: string;
  modelUsed: string;
}

/**
 * Service API for communicating with the server-side Gemini validation route.
 */
export async function validateIdea(params: ValidationParams): Promise<ValidationReport> {
  const response = await fetch('/api/validate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Server responded with status ${response.status}`);
  }

  return response.json();
}

/**
 * Service API for sending chat messages to the AI Startup Assistant route.
 */
export async function sendChatMessage(
  messages: ChatMessageParam[],
  reportContext?: ValidationReport | null
): Promise<ChatResponse> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages,
      reportContext,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Server responded with status ${response.status}`);
  }

  return response.json();
}
