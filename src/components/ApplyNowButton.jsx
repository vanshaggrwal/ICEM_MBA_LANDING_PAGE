import React, { useState, useEffect } from "react";

// NPF Widget Component
const NPFWidget = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://widgets.nopaperforms.com/emwgts.js";
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script); // Cleanup on unmount
    };
  }, []);

  return (
    <div
      className="npf_wgts"
      data-height="480px"  // Adjusted height from 400px to 480px
      data-w="461cd0a290146eddc5f8ea4007571517"
    ></div>
  );
};

// Apply Now Button Component
function ApplyNowButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Function to open modal
  const handleClick = () => setIsModalOpen(true);

  // Function to close modal
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      {/* Apply Now Button */}
      <div className="fixed right-[-48px] top-1/2 transform -translate-y-1/2 z-50">
        <button
          onClick={handleClick}
          className="bg-gradient-to-b from-[#018699] to-[#003c84] text-white py-1 px-6 shadow-lg transition duration-300 flex items-center justify-center transform -rotate-90 hover:bg-blue-700 hover:underline hover:scale-105 cursor-pointer"
        >
          Apply Now
        </button>
      </div>

      {/* Modal Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/30 backdrop-blur-md">
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl font-bold z-70"
            >
              &times;
            </button>

            {/* NPF Widget Form */}
            <div className="w-full bg-[#FCFAEE] border-2 border-[#F37021] rounded-lg shadow-lg overflow-hidden">
              <NPFWidget />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ApplyNowButton;
