'use client';

import { useEffect, useState } from 'react';
import Header from './Header';

interface ThankYouProps {
  responses: any;
}

export default function ThankYou({ responses }: ThankYouProps) {
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      text: "We made it on time, as promised. Fresh travel done right!",
      route: "HYDERABAD To VIJAYAWADA",
    },
    {
      text: "Comfortable journey with excellent service. Highly recommended!",
      route: "BANGALORE To CHENNAI",
    },
    {
      text: "Best bus experience ever. Will travel again!",
      route: "DELHI To AGRA",
    },
  ];

  const randomTestimonial = testimonials[Math.floor(Math.random() * testimonials.length)];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-12 md:py-20">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 md:p-16">
          {/* Thank You Section */}
          <div className="text-center mb-14">
            <div className="text-7xl mb-6">🙏</div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mb-3 leading-tight">
              Thank You!
            </h2>
            <p className="text-gray-600 text-lg font-medium">
              We appreciate your valuable feedback
            </p>
          </div>

          {/* Survey Summary */}
          <div className="bg-blue-50 rounded-xl p-7 mb-8 border-2 border-blue-200">
            <h3 className="font-bold text-gray-800 mb-4 text-base">Your Responses Summary:</h3>
            <div className="space-y-2 text-sm text-gray-700">
              {responses.q1 !== undefined && (
                <p>
                  <span className="font-medium">Likelihood to Recommend:</span> {responses.q1}/10
                </p>
              )}
              {responses.q5 && (
                <p>
                  <span className="font-medium">Aware of Instagram:</span> {responses.q5}
                </p>
              )}
              {responses.q6 && responses.q6.length > 0 && (
                <p>
                  <span className="font-medium">Improvement Preferences:</span>{' '}
                  {responses.q6.length} selected
                </p>
              )}
            </div>
          </div>

          {/* Testimonial Section */}
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-xl p-7 border-2 border-blue-200">
              <p className="text-lg font-semibold text-blue-600 mb-4">
                {randomTestimonial.route}
              </p>
              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0">😊</div>
                <p className="text-gray-700 italic text-base leading-relaxed">"{randomTestimonial.text}"</p>
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="space-y-3">
              <p className="text-center text-gray-600 font-semibold text-sm">
                Preparing your experience
              </p>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-sm">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-700 h-full transition-all duration-300 ease-out"
                  style={{ width: `${displayProgress}%` }}
                />
              </div>
              <p className="text-center text-xs text-gray-500 font-medium">{Math.round(displayProgress)}%</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 mt-12">
            <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-150 text-base hover:shadow-md">
              Back to Home
            </button>
            <button className="flex-1 px-6 py-3 bg-blue-100 text-blue-600 rounded-lg font-semibold hover:bg-blue-200 transition-colors duration-150 text-base hover:shadow-md">
              Share Feedback
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
