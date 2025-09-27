import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      score: "Band 8.5",
      country: "Canada",
      image: "SC",
      testimonial: "The AI speaking practice was a game-changer for me. I went from a 6.5 to 8.5 in just 2 months. The real-time feedback helped me identify and fix my pronunciation issues quickly.",
      achievement: "Achieved target score in 2 months"
    },
    {
      name: "Ahmed Hassan",
      score: "Band 7.0",
      country: "UAE", 
      image: "AH",
      testimonial: "The mock tests felt exactly like the real exam. The detailed analytics showed me exactly where I was losing points. The expert mentorship sessions were incredibly valuable.",
      achievement: "Improved from 5.5 to 7.0"
    },
    {
      name: "Maria Rodriguez",
      score: "Band 8.0",
      country: "Spain",
      image: "MR",
      testimonial: "I loved how the platform adapted to my learning style. The writing feedback was detailed and actionable. The band score predictor gave me confidence going into the actual test.",
      achievement: "First attempt success"
    }
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            Success Stories
          </h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Real students, real results. See how our platform helped them achieve their IELTS goals
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100">
              {/* Quote Icon */}
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-neutral-700 leading-relaxed mb-6 italic">
                "{testimonial.testimonial}"
              </blockquote>

              {/* Achievement Badge */}
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {testimonial.achievement}
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.image}
                </div>
                
                {/* Details */}
                <div>
                  <div className="font-semibold text-neutral-900">
                    {testimonial.name}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600">
                    <span className="font-medium text-primary-600">{testimonial.score}</span>
                    <span>•</span>
                    <span>{testimonial.country}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-neutral-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">25,000+</div>
              <div className="text-sm text-neutral-600">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">8.2</div>
              <div className="text-sm text-neutral-600">Average Band Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">95%</div>
              <div className="text-sm text-neutral-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">30+</div>
              <div className="text-sm text-neutral-600">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
