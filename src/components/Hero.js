import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-20 bg-gradient-to-br from-neutral-50 to-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                Master IELTS with
                <span className="text-primary-600"> Confidence</span>
              </h1>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl leading-relaxed">
                Achieve your target band score with our AI-powered practice platform, 
                expert mentorship, and proven strategies trusted by thousands of students worldwide.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-700 transition-all duration-200 transform hover:scale-105">
                Start Your Journey
              </button>
              <button className="border-2 border-neutral-300 text-neutral-700 px-8 py-4 rounded-xl text-lg font-medium hover:border-primary-300 hover:text-primary-600 transition-colors">
                Take Free Test
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">25,000+</div>
                <div className="text-sm text-neutral-600">Students Helped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">8.5</div>
                <div className="text-sm text-neutral-600">Average Band Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">95%</div>
                <div className="text-sm text-neutral-600">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 text-white shadow-2xl transform rotate-3">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="font-medium">Live Practice Session</span>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-sm opacity-90">Speaking Module</div>
                    <div className="font-semibold">Part 2: Describe a memorable journey</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-sm opacity-90">AI Band Score Prediction</div>
                    <div className="font-semibold text-green-300">Band 7.5 - 8.0</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Real-time feedback enabled
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
