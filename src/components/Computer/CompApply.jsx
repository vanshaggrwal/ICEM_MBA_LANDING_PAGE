import React, { useState, useEffect } from "react";
import backgroundImage from "../../assets/images/plane.png"; // Ensure the path is correct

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

// Admission Process Component
const AdmissionProcess = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Function to open modal
  const handleClick = () => setIsModalOpen(true);

  // Function to close modal
  const closeModal = () => setIsModalOpen(false);

  return (
    <div
      className="relative bg-[#FCFAEE] px-8 md:px-16 py-8 text-center text-white shadow-lg bg-contain bg-no-repeat bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Orange overlay above bg image, behind cards */}
      <div className="absolute inset-0 bg-[#FCFAEE] opacity-80 z-0"></div>

      <div className="relative z-10">
        <h2 className="text-3xl font-semibold mb-6 text-black">How to Apply</h2>
        <p className="text-lg mb-6 text-black">
          Follow these simple steps to apply for the MBA program at ICEM College Pune:
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mx-auto">
          {/* Step 1 */}
          <div
            className="relative bg-[#f7a35c] text-black p-6 shadow-xl w-full"
            style={{ backgroundColor: "rgba(243, 112, 33, 0.35)" }}
          >
            <div
              className="absolute top-[-15px] left-[-15px] bg-[#F37021] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "rgba(243, 112, 33, 0.95)" }}
            >
              1
            </div>
            <p className="text-lg">
              Fill out the online application form on our website.
            </p>
          </div>

          {/* Step 2 */}
          <div
            className="relative bg-[#f7a35c] text-black p-6 shadow-xl w-full"
            style={{ backgroundColor: "rgba(243, 112, 33, 0.35)" }}
          >
            <div
              className="absolute top-[-15px] left-[-15px] bg-[#F37021] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "rgba(243, 112, 33, 0.95)" }}
            >
              2
            </div>
            <p className="text-lg">
              Submit the required documents (mark sheets, ID, etc.)
            </p>
          </div>

          {/* Step 3 */}
          <div
            className="relative bg-[#f7a35c] text-black p-6 shadow-xl w-full"
            style={{ backgroundColor: "rgba(243, 112, 33, 0.35)" }}
          >
            <div
              className="absolute top-[-15px] left-[-15px] bg-[#F37021] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "rgba(243, 112, 33, 0.95)" }}
            >
              3
            </div>
            <p className="text-lg">Pay the application fee securely online.</p>
          </div>

          {/* Step 4 */}
          <div
            className="relative bg-[#f7a35c] text-black p-6 shadow-xl w-full"
            style={{ backgroundColor: "rgba(243, 112, 33, 0.35)" }}
          >
            <div
              className="absolute top-[-15px] left-[-15px] bg-[#F37021] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "rgba(243, 112, 33, 0.95)" }}
            >
              4
            </div>
            <p className="text-lg">
              Attend the counseling and interview session.
            </p>
          </div>

          {/* Step 5 */}
          <div
            className="relative bg-[#f7a35c] text-black p-6 shadow-xl w-full"
            style={{ backgroundColor: "rgba(243, 112, 33, 0.35)" }}
          >
            <div
              className="absolute top-[-15px] left-[-15px] bg-[#F37021] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "rgba(243, 112, 33, 0.95)" }}
            >
              5
            </div>
            <p className="text-lg">Confirm your seat and join ICEM!</p>
          </div>
        </div>

        <button 
          onClick={handleClick}
          className="bg-[#F37021] text-white py-2 px-6 rounded-full text-xl font-semibold shadow-lg hover:bg-[#d65c1a] transition-all mt-8"
        >
          Apply Now
        </button>
      </div>

      {/* New Modal Popup */}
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
    </div>
  );
};

export default AdmissionProcess;
