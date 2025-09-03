import React, { useState } from 'react';
import backgroundImage from '../../assets/images/join-bg.jpg'; // Adjust the path as necessary

function CompJoin() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleClick = () => {
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Show toast
    setToastMessage('Please fill in the application form details at the top of the page.');
    setShowToast(true);
    
    // Hide toast after 5 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  return (
    <div className="relative">
      {/* Background image */}
      <div
        className="bg-cover bg-center absolute top-0 left-0 w-full h-full"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></div>

      {/* Blue overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#F37021] opacity-90 z-10"></div>

      {/* Text content */}
      <div className="relative z-20 px-8 md:px-16 py-4">
        <div className="text-center mb-2">
          <h1 className="text-5xl font-bold text-white mb-6 mt-2">
            Join the MBA Programme at ICEM, Pune
          </h1>
          <p className="text-xl text-white mb-8">
            Empowering the next generation of entrepreneurs. Unlock your potential
            with our world-class curriculum and experienced faculty.
          </p>
          <button 
            onClick={handleClick}
            className="bg-transparent border-2 text-[#ffffff] py-2 px-6 rounded-full text-xl hover:bg-[#F37021] hover:text-white transition-all"
          >
            Apply Now
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-80 bg-[#F37021] text-white px-6 py-3 rounded-lg shadow-lg transition-opacity duration-300">
          <p className="text-center font-semibold">{toastMessage}</p>
        </div>
      )}
    </div>
  );
}

export default CompJoin;
