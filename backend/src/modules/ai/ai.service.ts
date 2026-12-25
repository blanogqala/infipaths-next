import type { AIProvider, TutorRequest, TutorResponse } from './ai.types.js';

// This service accepts only the minimum learning context; callers must authorise
// access to learner records before constructing a TutorRequest.
export async function generateTutorAnswer(
  provider: AIProvider,
  request: TutorRequest,
  trustedContext: string[] = []
): Promise<TutorResponse> {
  const message = request.message.trim();
  if (!message || message.length > 2000) {
    throw new Error('TUTOR_MESSAGE_INVALID');
  }

  if (request.educationLevel === 'LEVEL_1' &&
      request.grade !== undefined &&
      (request.grade < 8 || request.grade > 12)) {
    throw new Error('GRADE_OUT_OF_RANGE');
  }

  return provider.generateTutorAnswer({ ...request, message }, trustedContext.slice(0, 6));
}