// API Service for Laravel Backend Communication

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-laravel-app.com/api';

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Fetch all active assessment questions
  async getQuestions(): Promise<Question[]> {
    const response = await this.request<QuestionsResponse>('/assessment/questions');
    return response.data;
  }

  // Submit assessment answers
  async submitAssessment(submission: AssessmentSubmission): Promise<AssessmentResult> {
    const response = await this.request<ApiResponse<AssessmentResult>>('/assessment/submit', {
      method: 'POST',
      body: JSON.stringify(submission),
    });
    return response.data;
  }

  // Get assessment result by ID
  async getResult(resultId: number): Promise<AssessmentResult> {
    const response = await this.request<ApiResponse<AssessmentResult>>(`/assessment/results/${resultId}`);
    return response.data;
  }
}

export const apiService = new ApiService();

// Sample API calls that would be made to Laravel backend:

/*
GET /api/assessment/questions
Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "text": "When facing a complex problem, how do you typically approach it?",
      "order": 1,
      "is_active": true,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "text": "Describe your typical behavior in group settings.",
      "order": 2,
      "is_active": true,
      "created_at": "2024-01-15T10:31:00Z",
      "updated_at": "2024-01-15T10:31:00Z"
    }
  ],
  "meta": {
    "total": 15,
    "per_page": 50,
    "current_page": 1,
    "last_page": 1
  }
}

POST /api/assessment/submit
Request Body:
{
  "answers": [
    {
      "question_id": 1,
      "answer_text": "I like to break down complex problems into smaller, manageable parts. I start by gathering all relevant information and data, then analyze each component systematically."
    },
    {
      "question_id": 2,
      "answer_text": "In group settings, I tend to listen first and observe the dynamics. I prefer to contribute when I have something valuable to add rather than speaking just to be heard."
    }
  ],
  "user_info": {
    "email": "user@example.com",
    "name": "John Doe"
  }
}

Response:
{
  "success": true,
  "data": {
    "id": 123,
    "genius_type": "Analytical Genius",
    "description": "You excel at breaking down complex problems...",
    "strengths": ["Logical reasoning", "Problem-solving", "Attention to detail"],
    "careers": ["Data Scientist", "Research Analyst", "Engineer"],
    "scores": {
      "analytical": 85,
      "strategic": 65,
      "creative": 45,
      "collaborative": 70
    },
    "created_at": "2024-01-15T14:30:00Z"
  },
  "message": "Assessment completed successfully"
}
*/