// Import images for each course
import imgMarketing from "../../assets/images/mm.avif";
import imgFinance from "../../assets/images/fm.avif";
import imgHR from "../../assets/images/hrm.avif";
import imgOperations from "../../assets/images/om.avif";
import imgAnalyst from "../../assets/images/ba.avif";
import { FaArrowRight } from "react-icons/fa";
import React, { useState } from "react";
import NPFWidget from "./NPFWidget"; // Import the NPFWidget component

const mbaCourses = [
  {
    title: "Marketing Management",
    duration: "2 Years",
    img: imgMarketing,
  },
  {
    title: "Finance Management",
    duration: "2 Years",
    img: imgFinance,
  },
  {
    title: "Human Resource Management",
    duration: "2 Years",
    img: imgHR,
  },
  {
    title: "Operation Management",
    duration: "2 Years",
    img: imgOperations,
  },
  {
    title: "Business Analyst",
    duration: "2 Years",
    img: imgAnalyst,
  },
];

const MBACourses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApplyClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="px-4 md:px-16 w-full py-6 bg-gradient-to-br from-[#fff7f2] via-[#fff3e6] to-[#ffe5d1] relative overflow-hidden">
      <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center text-[#F37021] tracking-tight drop-shadow-lg">
        MBA Courses
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        {mbaCourses.map((course, idx) => (
          <div
            key={idx}
            className="group relative border border-[#ffd6b3] rounded-2xl bg-white shadow-xl shadow-orange-100 hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 flex flex-col h-full overflow-hidden transform hover:-translate-y-2 hover:border-[#F37021]"
            style={{ minHeight: 320 }}
            tabIndex={0}
          >
            {/* Image on top with hover zoom, no padding so image touches card borders */}
            <div className="w-full flex items-center justify-center">
              <img
                src={course.img}
                alt={course.title + " image"}
                className="object-cover w-full h-40 md:h-56 transition-transform duration-300 group-hover:scale-105"
                draggable="false"
              />
            </div>
            {/* Content below */}
            <div className="flex flex-col justify-between p-4 flex-1 w-full">
              <h3 className="text-lg font-bold mb-2 text-[#F37021] group-hover:text-[#d65c1a] transition-colors duration-300 leading-tight min-h-[48px]">
                {course.title}
              </h3>
              <div className="mb-1 text-gray-600 text-sm">
                Duration:{" "}
                <span className="font-semibold text-[#F37021]">
                  {course.duration}
                </span>
              </div>
              {/* Fees removed as per request */}
              <button
                onClick={handleApplyClick}
                className="mt-auto flex items-center justify-center gap-1 px-3 py-1.5 bg-white border border-[#F37021] text-[#F37021] text-sm font-medium rounded-md shadow-sm hover:bg-[#F37021] hover:text-white hover:shadow focus:outline-none focus:ring-2 focus:ring-[#F37021] transition-all duration-200 relative overflow-hidden group/apply"
                tabIndex={0}
              >
                <span className="z-10">Apply</span>
                <FaArrowRight className="ml-1 text-xs group-hover/apply:translate-x-1 transition-transform duration-200" />
                {/* Microinteraction ripple */}
                <span className="absolute inset-0 rounded-md pointer-events-none group-hover/apply:animate-ripple"></span>
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Ripple animation style */}
      <style>{`
  .group/apply:active .group-hover/apply:animate-ripple {
          animation: ripple 0.4s linear;
        }
        @keyframes ripple {
          0% { background: rgba(243,112,33,0.15); }
          100% { background: rgba(243,112,33,0); }
        }
      `}</style>

      {/* Modal Popup with Animations */}
      {isModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/30 backdrop-blur-md transition-all duration-500 ease-out">
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto transform transition-all duration-300 ease-out scale-100 opacity-100 animate-fadeInUp">
            {/* Close Button with Microinteraction */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl font-bold z-70 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-400 rounded-full p-1"
            >
              &times;
            </button>

            {/* Modal Content - NPF Form */}
            <div className="p-4">
              <NPFWidget />
            </div>
          </div>
        </div>
      )}

      {/* Custom Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default MBACourses;
