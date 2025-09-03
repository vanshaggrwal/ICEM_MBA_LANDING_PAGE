import { useEffect, useState } from 'react';

function ThankYou() {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Trigger Google Ads conversion event on page load
    if (window.gtag) {
      window.gtag('event', 'conversion', {'send_to': 'AW-17526008744/sAysCIuW0pIbEKjXhqVB'});
    }

    // Countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = '/'; // Redirect to home page
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FCFAEE] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Thank You!</h1>
        <p className="text-gray-600 mb-6">
          We have received your enquiry and will respond to you within 24 hours. For urgent enquiries please call us on one of the telephone numbers below.
        </p>
        <p className="text-gray-600 mb-6">
          <a href="tel:02114661500" className="font-semibold">02114 – 661500 / 666</a>
        </p>
        <p className="text-sm text-gray-500 mb-4">
          You will be redirected to the home page in {countdown} second{countdown !== 1 ? 's' : ''}.
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="w-full bg-[#F37021] text-white py-2 px-4 rounded-md hover:bg-[#d65b0e] transition-colors font-semibold"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default ThankYou;