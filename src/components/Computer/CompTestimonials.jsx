import { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
// Import images directly
import SantanuBrahme from "../../assets/images/SantanuBrahme.png";
import VidyaNair from "../../assets/images/VidyaNair.png";

function Testimonials() {
  const testimonials = [
    {
      name: "Santanu Brahme",
      role: "Pre and post Sales Engineer",
      company: "Hettich India Pvt. Ltd",
      text: "ICEM has a wonderful group of faculties who have a great bonding with students and parents. Various good companies come to college for campus interview, placement is also good. College has very nice environment. Thanks ICEM for the great opportunity. There's a lot that I learned when I was working in the placement cell.",
      placementCellRole:
        "Role of placement cell in my campus selection: First of all, I must thank one of the most active & helpful groups of ICEM - Placement cell. Placement cell played vital role in our preparation for the interviews, GDs & soft skills development. Interviews are to be faced with full conﬁdence & that key to the success is taught through various activities held by placement cell in ICEM.",
      image: SantanuBrahme, // Use imported image reference
    },
    {
      name: "Vidya Nair",
      role: "Analyst IT Audit",
      company: "KPMG",
      text: "Role of placement cell in my campus selection: First of all, I must thank one of the most active & helpful groups of ICEM - Placement cell. Placement cell played vital role in our preparation for the interviews, GDs & soft skills development. Interviews are to be faced with full conﬁdence & that key to the success is taught through various activities held by placement cell in ICEM.",
      image: VidyaNair, // Use imported image reference
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <div className=" px-4 sm:px-8 md:px-16 py-10 bg-[#FCFAEE] relative overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-semibold text-[#F37021] mb-8 text-center">
        Student Testimonials
      </h2>

      <div className="bg-white/70 backdrop-blur-md shadow-xl shadow-orange-100 border border-[#ffd6b3] rounded-2xl">
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-4 sm:p-6 flex flex-col md:flex-row items-start text-left"
            >
              <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full object-cover shadow-md"
                />
              </div>

              <div className="w-full">
                <p className="text-base sm:text-lg font-semibold text-[#000000] mb-1">
                  {testimonial.name}
                </p>
                <p className="text-sm sm:text-base text-gray-500 mb-3">
                  {testimonial.role} at {testimonial.company}
                </p>
                <p className="text-sm sm:text-base text-gray-600 mb-3">
                  {testimonial.text}
                </p>
                {testimonial.placementCellRole && (
                  <p className="text-sm sm:text-base text-gray-600 italic">
                    {testimonial.placementCellRole}
                  </p>
                )}
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default Testimonials;
