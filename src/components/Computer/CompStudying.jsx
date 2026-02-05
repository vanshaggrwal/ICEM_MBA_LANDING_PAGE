import React, { useEffect } from "react";
import {
  FaStar,
  FaBuilding,
  FaUsers,
  FaLaptop,
  FaGraduationCap,
  FaChartLine,
} from "react-icons/fa";
import MyImage from "../../assets/images/std-mba.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

function CompStudying() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <section className="relative w-full overflow-hidden poppins-regular">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${MyImage})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* CONTENT */}
      <div className="relative z-10 px-6 md:px-16 py-20 text-white">
        {/* HEADINGS (unchanged text) */}
        <h1
          className="text-2xl md:text-4xl font-semibold text-center mb-2"
          data-aos="fade-up"
        >
          Studying with Indira College of
        </h1>

        <h1
          className="text-2xl md:text-4xl font-extralight text-center text-[#F37021] mb-6"
          data-aos="fade-up"
        >
          Engineering & Management
        </h1>

        <p
          className="text-center max-w-4xl mx-auto text-base md:text-lg mb-14 text-white/90"
          data-aos="fade-up"
        >
          Indira College of Engineering & Management offers a robust academic
          environment, blending advanced theoretical knowledge with practical
          applications. We provide our students with opportunities to excel both
          in academics and in real-world industry settings.
        </p>

        {/* ICON GRID (same content, different layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-14 max-w-6xl mx-auto">
          <Item icon={<FaStar />} text="15+ YEARS OF ACADEMIC EXCELLENCE" />
          <Item icon={<FaUsers />} text="350+ LEADING RECRUITERS" />
          <Item
            icon={<FaBuilding />}
            text="STRONG INDUSTRY-INSTITUTE INTERACTION"
          />
          <Item icon={<FaLaptop />} text="42 LAKHS HIGHEST PACKAGE OFFERED" />
          <Item
            icon={<FaGraduationCap />}
            text="STATE OF THE ART INFRASTRUCTURE"
          />
          <Item
            icon={<FaChartLine />}
            text="PRACTICAL LEARNING APPROACH"
          />
        </div>
      </div>
    </section>
  );
}

/* Feature Row – same text, new UI */
function Item({ icon, text }) {
  return (
    <div
      className="flex items-center gap-4 text-sm md:text-base"
      data-aos="zoom-in"
    >
      <div className="text-[#F37021] text-xl md:text-2xl">
        {icon}
      </div>
      <p className="text-white uppercase tracking-wide">{text}</p>
    </div>
  );
}

export default CompStudying;
