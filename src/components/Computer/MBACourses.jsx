import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import NPFWidget from "./NPFWidget";

// Images
import imgMarketing from "../../assets/images/mm.avif";
import imgFinance from "../../assets/images/fm.avif";
import imgHR from "../../assets/images/hrm.avif";
import imgOperations from "../../assets/images/om.avif";
import imgAnalyst from "../../assets/images/ba.avif";

const mbaCourses = [
  { title: "Marketing Management", img: imgMarketing, popular: true },
  { title: "Finance Management", img: imgFinance },
  { title: "Human Resource Management", img: imgHR, popular: true },
  { title: "Operation Management", img: imgOperations },
  { title: "Business Analyst", img: imgAnalyst },
];
 const openModal = () => {
    setIsModalOpen(true);
    setTimeout(() => setIsVisible(true), 10);
  };

  const closeModal = () => {
    setIsVisible(false);
    setTimeout(() => setIsModalOpen(false), 300);
  };
const MBACourses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="px-6 md:px-16 py-16 bg-white">
      {/* Heading */}
      <h2 className="text-center text-2xl md:text-4xl font-bold mb-12">
        Our <span className="text-[#F37021]">MBA</span> Courses
      </h2>

      {/* ONE ROW */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        {mbaCourses.map((course, idx) => (
          <div
  key={idx}
  className="
    min-w-[240px]
    max-w-[240px]
    bg-white
    rounded-2xl
    shadow-lg
    hover:shadow-2xl
    transition-all
    duration-300
    ease-out
    transform
    hover:scale-105
    overflow-hidden
    flex-shrink-0
  "
>

            {/* Image */}
            <div className="relative">
              {course.popular && (
                <span className="absolute top-2 left-2 bg-[#F37021] text-white text-xs px-2 py-0.5 rounded-full font-semibold z-10">
                  POPULAR
                </span>
              )}
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-36 object-cover  "
                draggable={false}
              />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col">
              <h3 className="text-sm font-bold mb-1">
                {course.title}
              </h3>

              <p className="text-xs text-gray-500 mb-4">
                MBA Specialization
              </p>

              {/* Buttons (ALWAYS VISIBLE) */}
              <div className="flex items-center justify-between mt-auto">
               <button
                    onClick={openModal}
                    className="text-xs font-semibold text-[#3AAFA9]] hover:underline"
                  >
                    Explore Course →
                  </button>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#F37021] text-white px-3 py-1.5 rounded-md text-xs font-semibold hover:opacity-90 transition"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur">
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-3 text-2xl text-gray-500 hover:text-black"
            >
              ×
            </button>

            <div className="p-4">
              <NPFWidget />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MBACourses;
