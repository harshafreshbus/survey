'use client';

import Header from './Header';
interface ThankYouProps {
  responses: any;
}

export default function ThankYou({ responses }: ThankYouProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50" suppressHydrationWarning>
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-12 md:py-20">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 md:p-20">
          {/* Thank You Section */}
          <div className="text-center flex flex-col items-center justify-center space-y-6">
            <img
              alt="Successful Img"
              width="160"
              height="160"
              decoding="async"
              data-nimg="1"
              className="rounded-full object-contain mx-auto"
              src="assets/images/tripDetails/journeySuccess.svg"
              style={{ color: 'transparent' }}
            />
            <p className="exo_2_87f4e286-module__e1ZCMG__className text-base font-extrabold">
              THANK YOU!
            </p>
            <p className="mt-3 max-w-xs text-center text-gray-800">
              We appreciate your valuable feedback
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
