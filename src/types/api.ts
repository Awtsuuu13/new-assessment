// API Types for Laravel Backend Integration

export interface Question {
  id: number;
  text: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface QuestionsResponse {
  data: Question[];
  meta: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
  };
}

export interface AssessmentSubmission {
  answers: {
    question_id: number;
    answer_text: string;
  }[];
  user_info?: {
    email?: string;
    name?: string;
  };
}

export interface AssessmentResult {
  id: number;
  genius_type: string;
  description: string;
  strengths: string[];
  careers: string[];
  scores: {
    analytical: number;
    strategic: number;
    creative: number;
    collaborative: number;
  };
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}