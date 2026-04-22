'use client';

import Header from './Header';

export default function ThankYou() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6]" suppressHydrationWarning>
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="flex w-full justify-center">
          <div className="flex max-h-full w-full max-w-[450px] flex-col justify-center gap-2 overflow-auto rounded bg-white p-8 shadow-md">
            <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
              <div className="mb-2 flex h-32 w-32 items-center justify-center rounded-full">
                <img 
                  alt="Successful Img" 
                  width="128" 
                  height="128" 
                  decoding="async" 
                  className="rounded-full object-contain" 
                  src="assets/images/tripDetails/journeySuccess.svg" 
                  style={{ color: 'transparent' }}
                />
              </div>
              <p className="text-2xl font-extrabold text-gray-900 uppercase tracking-wide">THANK YOU!</p>
              <p className="text-lg text-gray-600 font-medium leading-relaxed">
                You've successfully finished your journey with Fresh Bus
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
