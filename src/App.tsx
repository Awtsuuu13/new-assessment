import React, { useState } from 'react';
import { useEffect } from 'react';
import Assessment from './components/Assessment';
import { 
  Brain, 
  Sparkles, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Zap, 
  Target, 
  Clock,
  Shield,
  Award,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAssessment, setShowAssessment] = useState(false);
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  const geniusProfiles = [
    {
      type: "Analytical Innovator",
      skill: "Strategic Thinking",
      percentage: 95,
      traits: [
        "Deep analytical abilities",
        "Natural problem solver", 
        "Innovation catalyst"
      ]
    },
    {
      type: "Creative Visionary",
      skill: "Creative Intelligence",
      percentage: 88,
      traits: [
        "Imaginative thinking",
        "Artistic expression",
        "Future-focused mindset"
      ]
    },
    {
      type: "Strategic Leader",
      skill: "Leadership Potential",
      percentage: 92,
      traits: [
        "Natural leadership",
        "Goal-oriented approach",
        "Team inspiration"
      ]
    },
    {
      type: "Collaborative Genius",
      skill: "Emotional Intelligence",
      percentage: 89,
      traits: [
        "Empathetic communication",
        "Team collaboration",
        "Relationship building"
      ]
    }
  ];

  // Rotate through profiles every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProfileIndex((prev) => (prev + 1) % geniusProfiles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Animate percentage when profile changes
  useEffect(() => {
    setAnimatedPercentage(0);
    const targetPercentage = geniusProfiles[currentProfileIndex].percentage;
    
    const animationDuration = 1000; // 1 second
    const steps = 50;
    const increment = targetPercentage / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setAnimatedPercentage(Math.min(increment * currentStep, targetPercentage));
      
      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, animationDuration / steps);

    return () => clearInterval(timer);
  }, [currentProfileIndex]);

  if (showAssessment) {
    return <Assessment onBack={() => setShowAssessment(false)} />;
  }

  const features = [
    {
      icon: Brain,
      title: "Advanced Psychology",
      description: "Based on cutting-edge research in cognitive science and personality psychology"
    },
    {
      icon: Zap,
      title: "Quick Assessment",
      description: "Get profound insights in just 10 minutes with our streamlined assessment"
    },
    {
      icon: Target,
      title: "Personalized Results",
      description: "Receive a detailed report tailored specifically to your unique genius profile"
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is completely secure and never shared with third parties"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager",
      text: "This test completely changed how I approach my career. I finally understand my natural strengths and how to leverage them.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "Creative Director",
      text: "The insights were incredibly accurate. It's like having a personal coach who truly understands your potential.",
      rating: 5
    },
    {
      name: "Dr. Amanda Foster",
      role: "Research Scientist",
      text: "As a scientist, I was skeptical, but the methodology is sound and the results are genuinely helpful.",
      rating: 5
    }
  ];

  const stats = [
    { number: "500K+", label: "Tests Completed" },
    { number: "98%", label: "Accuracy Rate" },
    { number: "4.9/5", label: "User Rating" },
    { number: "16", label: "Questions" }
  ];

  const currentProfile = geniusProfiles[currentProfileIndex];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src="./icon.png" alt="1%Genius Logo" className="h-8 w-8" />
              <span className="text-xl font-bold text-genius-900">1%Genius</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-gray-700 hover:text-genius-900 transition-colors">How It Works</a>
              <a href="#features" className="text-gray-700 hover:text-genius-900 transition-colors">Features</a>
              <a href="#testimonials" className="text-gray-700 hover:text-genius-900 transition-colors">Reviews</a>
              <button 
                onClick={() => setShowAssessment(true)}
                className="bg-genius-900 text-white px-6 py-2 rounded-full hover:bg-genius-800 transition-colors"
              >
                Start Test
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-2 space-y-1">
              <a href="#how-it-works" className="block px-3 py-2 text-gray-700 hover:text-genius-900">How It Works</a>
              <a href="#features" className="block px-3 py-2 text-gray-700 hover:text-genius-900">Features</a>
              <a href="#testimonials" className="block px-3 py-2 text-gray-700 hover:text-genius-900">Reviews</a>
              <button 
                onClick={() => setShowAssessment(true)}
                className="w-full mt-2 bg-genius-900 text-white px-6 py-2 rounded-full hover:bg-genius-800 transition-colors"
              >
                Start Test
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-genius-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div className="mb-8 lg:mb-0">
              <div className="inline-flex items-center space-x-2 bg-genius-100 text-genius-900 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Award className="w-4 h-4" />
                <span>Trusted by 500,000+ professionals</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Discover Your 
                <span className="text-genius-900 block">Unique Genius</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Unlock your hidden potential with our scientifically-backed personality assessment. 
                Join the top 1% who truly understand their strengths and leverage them for success.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={() => setShowAssessment(true)}
                  className="bg-genius-900 text-white px-8 py-4 rounded-full hover:bg-genius-800 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2 font-semibold"
                >
                  <span>Start Your Assessment</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-genius-900 text-genius-900 px-8 py-4 rounded-full hover:bg-genius-900 hover:text-white transition-all duration-200 font-semibold">
                  Learn More
                </button>
              </div>
              
              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>100% Private</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Instant Results</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-1 transition-transform duration-300">
                <div className="bg-gradient-to-r from-genius-900 to-genius-700 rounded-2xl p-6 mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Your Genius Profile</h3>
                      <p className="text-white/80 text-sm transition-all duration-500 ease-in-out">
                        {currentProfile.type}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-white/80 text-sm">
                      <span className="transition-all duration-500 ease-in-out">
                        {currentProfile.skill}
                      </span>
                      <span className="transition-all duration-300 ease-in-out">
                        {Math.round(animatedPercentage)}%
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-white h-2 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${animatedPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {currentProfile.traits.map((trait, index) => (
                    <div key={`${currentProfileIndex}-${index}`} className="flex items-center space-x-3 animate-fade-in">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 transition-all duration-500 ease-in-out">
                        {trait}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="absolute top-4 left-4 w-full h-full bg-gradient-to-r from-genius-200 to-genius-100 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-genius-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-genius-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why 1%Genius is Different
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our assessment goes beyond surface-level personality tests to reveal the unique genius within you.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group p-6 rounded-2xl border border-gray-100 hover:border-genius-200 hover:shadow-lg transition-all duration-200">
                <div className="w-12 h-12 bg-genius-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-genius-200 transition-colors">
                  <feature.icon className="w-6 h-6 text-genius-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three simple steps to unlock your genius potential
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-genius-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Take the Assessment</h3>
              <p className="text-gray-600">Answer carefully crafted questions designed to reveal your natural thinking patterns and preferences.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-genius-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Get Your Profile</h3>
              <p className="text-gray-600">Receive a detailed analysis of your unique genius type, strengths, and potential growth areas.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-genius-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Transform Your Life</h3>
              <p className="text-gray-600">Apply your insights to make better decisions, improve relationships, and achieve your goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands who have discovered their unique genius
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-genius-900 to-genius-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Discover Your Genius?
          </h2>
          <p className="text-xl text-genius-100 mb-8 max-w-2xl mx-auto">
            Join the elite 1% who truly understand their potential. Your journey to greatness starts with a single click.
          </p>
          <button 
            onClick={() => setShowAssessment(true)}
            className="bg-white text-genius-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 font-semibold text-lg inline-flex items-center space-x-2"
          >
            <span>Start Your Free Assessment</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <div className="mt-6 text-genius-200 text-sm">
            No credit card required • 100% free • 16 questions
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <img src="./icon.png" alt="1%Genius Logo" className="h-8 w-8" />
                <span className="text-xl font-bold">1%Genius</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Empowering individuals to discover and leverage their unique genius for extraordinary success.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                  <span className="text-sm">f</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                  <span className="text-sm">t</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                  <span className="text-sm">in</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 1%Genius. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;