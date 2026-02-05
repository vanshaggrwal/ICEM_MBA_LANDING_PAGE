import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faUserGraduate,
  faTrophy,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Testimonials from "./CompTestimonials";
import CompApply from "./CompApply";

function ICEMLandingPage() {
  return (
    <div className="bg-[#FCFAEE] relative poppins-regular">
      <div className="px-6 sm:px-12 md:px-16 py-16">

        {/* WHY CHOOSE MBA */}
        <section className="text-center mb-24">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-14">
            Why Choose <span className="text-[#F37021]">MBA</span> at ICEM College?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            
            {/* Card 1 */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#F37021] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <FontAwesomeIcon icon={faGraduationCap} className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#000000] mb-3">
                Top-notch Curriculum
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our MBA programme offers a robust curriculum designed to prepare you
                for the future of technology. Learn from experts in the field and
                gain hands-on experience.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#F37021] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <FontAwesomeIcon icon={faUserGraduate} className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#000000] mb-3">
                Experienced Faculty
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Learn from experienced professors and industry experts who are
                passionate about educating the next generation of entrepreneurs.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#F37021] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <FontAwesomeIcon icon={faTrophy} className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#000000] mb-3">
                Practical Learning Approach
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The MBA programme will facilitate practical learning of different
                functional areas of management with an integrated approach to
                various functions of management.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#F37021] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <FontAwesomeIcon icon={faRocket} className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#000000] mb-3">
                Excellent Placements
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our MBA graduates have gone on to secure prestigious positions in
                top companies, with an outstanding placement rate year after year.
              </p>
            </div>

          </div>
        </section>
      </div>

      {/* Admission Process */}
      <CompApply />

      {/* Testimonials */}
      <Testimonials />
    </div>
  );
}

export default ICEMLandingPage;
