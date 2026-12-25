export type EducationLevel = 'LEVEL_1' | 'LEVEL_2' | 'LEVEL_3';

export interface TutorRequest {
  message: string;
  educationLevel: EducationLevel;
  grade?: number;
  subject?: string;
  topic?: string;
}

export interface TutorResponse {
  answer: string;
  model: string;
  grounded: boolean;
}

// Providers implement this contract so the orchestration layer is not tied to Gemini.
export interface AIProvider {
  readonly name: string;
  generateTutorAnswer(request: TutorRequest, trustedContext?: string[]): Promise<TutorResponse>;
}