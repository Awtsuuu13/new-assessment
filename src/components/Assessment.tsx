import React, { useState } from 'react';
import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Clock, Brain, AlertTriangle, X } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface AssessmentProps {
  onBack: () => void;
}

const Assessment: React.FC<AssessmentProps> = ({ onBack }) => {
  const [showUserForm, setShowUserForm] = useState(true);
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [showBackConfirmation, setShowBackConfirmation] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook-test/personality-assessment';

  // Load hardcoded questions (reduced to 3 for testing)
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setLoading(true);
        
        // Only 3 questions for testing
        const testQuestions: Question[] = [
          { id: 1, text: "When I'm operating at my absolute best as a leader, this is what it looks like:", order: 1, is_active: true, created_at: '', updated_at: '' },
          { id: 2, text: "Others consistently come to me for:", order: 2, is_active: true, created_at: '', updated_at: '' },
          { id: 3, text: "If my team had to describe my top leadership strength in one sentence, they'd probably say:", order: 3, is_active: true, created_at: '', updated_at: '' },
        ];

        setQuestions(testQuestions);
        setError(null);
        
      } catch (err) {
        setError('Failed to load questions. Please try again.');
        console.error('Error loading questions:', err);
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, []);

  const handleBackClick = () => {
    if (Object.keys(answers).length > 0 && !showResults && !showUserForm) {
      setShowBackConfirmation(true);
    } else {
      onBack();
    }
  };

  const confirmBack = () => {
    setShowBackConfirmation(false);
    onBack();
  };

  const cancelBack = () => {
    setShowBackConfirmation(false);
  };

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion]?.id]: value
    }));
  };

  const handleSubmit = async () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      try {
        setSubmitting(true);
        
        const userName = localStorage.getItem('userName') || 'User';
        const userEmail = localStorage.getItem('userEmail') || '';
        
        // Format all responses for AI analysis
        const formattedResponses = questions.map((question, index) => {
          const answer = answers[question.id] || '';
          return `Question ${index + 1}: ${question.text}\nResponse: ${answer}\n`;
        }).join('\n---\n');

        const submission = {
          name: userName,
          email: userEmail,
          responses: formattedResponses,
          timestamp: new Date().toISOString(),
          questionsCount: questions.length
        };

        console.log('Submitting to n8n:', submission);

        const response = await fetch(N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(submission)
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        console.log('n8n response:', result);
        setShowResults(true);
        
      } catch (err) {
        console.error('Submission error:', err);
        setError('Failed to submit assessment. Please try again.');
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  // User Info Form Component - Fixed input issues
  if (showUserForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-genius-50 to-white py-12">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-genius-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Leadership Assessment (Test)
              </h2>
              <p className="text-gray-600">
                We'll send your AI-generated profile via email. Only 3 questions for testing.
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo(prev => ({...prev, name: e.target.value}))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-genius-900 focus:outline-none focus:ring-1 focus:ring-genius-900"
                  placeholder="Enter your full name"
                  autoComplete="name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={userInfo.email}
                  onChange={(e) => setUserInfo(prev => ({...prev, email: e.target.value}))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-genius-900 focus:outline-none focus:ring-1 focus:ring-genius-900"
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
              </div>
              
              <button
                onClick={() => {
                  localStorage.setItem('userName', userInfo.name);
                  localStorage.setItem('userEmail', userInfo.email);
                  setShowUserForm(false);
                }}
                disabled={!userInfo.name.trim() || !userInfo.email.trim()}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  userInfo.name.trim() && userInfo.email.trim()
                    ? 'bg-genius-900 text-white hover:bg-genius-800'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Start Test Assessment (3 Questions)
              </button>
            </div>
            
            <div className="mt-6 text-center">
              <button
                onClick={onBack}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-genius-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-genius-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-genius-900 font-medium">Loading test questions...</p>
        </div>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-genius-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Assessment</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={onBack}
            className="bg-genius-900 text-white px-6 py-2 rounded-lg hover:bg-genius-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Email confirmation screen
  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-genius-50 to-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-genius-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Test Assessment Complete!</h1>
            <p className="text-xl text-gray-600">Your AI-generated profile is being created from your 3 responses.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-genius-900 mb-4">Check Your Email</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Our AI is analyzing your {questions.length} test responses to create a sample leadership profile. 
                Your results will be sent to:
              </p>
              <p className="text-lg font-semibold text-genius-900 bg-genius-50 px-4 py-2 rounded-lg inline-block">
                {localStorage.getItem('userEmail')}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4">
                <Brain className="w-8 h-8 text-genius-900 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">AI Analysis</h3>
                <p className="text-sm text-gray-600">AI processes your responses</p>
              </div>
              <div className="text-center p-4">
                <CheckCircle className="w-8 h-8 text-genius-900 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Test Profile</h3>
                <p className="text-sm text-gray-600">Sample leadership insights</p>
              </div>
              <div className="text-center p-4">
                <ArrowRight className="w-8 h-8 text-genius-900 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Email Delivery</h3>
                <p className="text-sm text-gray-600">Results sent to your inbox</p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <h3 className="font-semibold text-yellow-800 mb-2">🧪 Test Mode Active</h3>
              <p className="text-yellow-700">
                This is a test with only 3 questions. The full assessment has 16 detailed leadership questions 
                for more comprehensive analysis.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleBackClick}
              className="bg-genius-900 text-white px-8 py-3 rounded-full hover:bg-genius-800 transition-colors font-semibold"
            >
              Back to Home
            </button>
            <p className="text-gray-600 mt-4">
              Check your spam folder if you don't see the email within a few minutes.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentAnswer = answers[questions[currentQuestion]?.id] || '';
  const canSubmit = currentAnswer.trim() !== '';
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-genius-50 to-white py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleBackClick}
              className="flex items-center space-x-2 text-genius-900 hover:text-genius-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
          
          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center space-x-2">
            <img src="./icon.png" alt="1%Genius Logo" className="h-8 w-8" />
            <span className="text-xl font-bold text-genius-900">1%Genius</span>
          </div>
          
          <div className="bg-yellow-100 px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-yellow-800">TEST MODE</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-genius-900">
              Question {currentQuestion + 1} of {questions.length} (Test)
            </span>
            <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-genius-900 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Content */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-medium text-genius-900 bg-genius-100 px-3 py-1 rounded-full">
                Test Question {currentQuestion + 1} of {questions.length}
              </span>
              {canSubmit && (
                <span className="text-sm text-green-600 flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4" />
                  <span>Ready to submit</span>
                </span>
              )}
            </div>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-8 leading-relaxed">
              {questions[currentQuestion]?.text}
            </h2>

            <div className="space-y-6">
              <textarea
                value={currentAnswer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Share your thoughts for this test question..."
                className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl resize-none focus:border-genius-900 focus:outline-none transition-colors"
              />
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>Test mode - brief answers are fine</span>
                <span>{currentAnswer.length} characters</span>
              </div>
              
              {/* Navigation Buttons */}
              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                    currentQuestion === 0
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit || submitting}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                    canSubmit && !submitting
                      ? 'bg-genius-900 text-white hover:bg-genius-800'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Generating Test Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>{isLastQuestion ? 'Generate Test Profile' : 'Next Question'}</span>
                      {isLastQuestion ? <CheckCircle className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showBackConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Confirm Navigation</h3>
              </div>
              <button
                onClick={cancelBack}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-gray-600 mb-6">
              You have answered {Object.keys(answers).length} question{Object.keys(answers).length !== 1 ? 's' : ''}. 
              Are you sure you want to go back to the home page? Your progress will be lost.
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={cancelBack}
                className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Continue Assessment
              </button>
              <button
                onClick={confirmBack}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Yes, Go Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assessment;