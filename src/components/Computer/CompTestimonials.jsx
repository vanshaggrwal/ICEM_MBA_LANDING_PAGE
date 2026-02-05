import { useRef } from "react";
import Slider from "react-slick";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Images
import SantanuBrahme from "../../assets/images/SantanuBrahme.png";
import VidyaNair from "../../assets/images/VidyaNair.png";

// Brochure
import brochurePDF from "../../assets/images/bg-mba-icem.jpg";

// Slick styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function CompTestimonials() {
  const sliderRef = useRef(null);

  const testimonials = [
    {
      name: "Vikrant Kulkarni",
      company: "Nayara Energy Limited",
      text: "I am grateful to Indira Global Business School for helping me unleash my worth in these 2 years. The curriculum and activities provided a strong professional platform.",
      image: SantanuBrahme,
    },
    {
      name: "Vidya Nair",
      company: "KPMG",
      text: "Placement cell played a vital role in our preparation for interviews, GDs & soft skills development. The confidence gained through ICEM activities helped me succeed.",
      image: VidyaNair,
    },
  ];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = brochurePDF;
    link.download = "ICEM_MBA_Brochure.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    /* 🔶 DARK ORANGE BACKGROUND (replacing dark green) */
    <section className="bg-[#8a3d12] px-6 md:px-16 py-20 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8">
            Student Testimonials
          </h2>

          {/* 🟧 LIGHT ORANGE TESTIMONIAL CARD */}
          <div className="bg-[#f39a5a] rounded-2xl p-10 md:p-12 relative shadow-lg max-w-[780px]">
            <FaQuoteLeft className="text-white/50 text-3xl mb-4" />

            <Slider ref={sliderRef} {...settings}>
              {testimonials.map((t, idx) => (
                <div key={idx}>
                  <p className="text-base md:text-lg mb-6 leading-relaxed text-white">
                    “{t.text}”
                  </p>

                  <div className="flex items-center gap-4 mt-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-white/90">{t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>

            {/* Slider Arrows */}
            <div className="absolute right-6 bottom-6 flex gap-2">
              <button
                onClick={() => sliderRef.current?.slickPrev()}
                className="w-8 h-8 rounded-full bg-white/30 hover:bg-white/40 flex items-center justify-center transition"
              >
                <FaChevronLeft />
              </button>
              <button
                onClick={() => sliderRef.current?.slickNext()}
                className="w-8 h-8 rounded-full bg-white/30 hover:bg-white/40 flex items-center justify-center transition"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT CTA */}
        <div>
          <h3 className="text-3xl font-semibold mb-4">
            Ready to Lead?
          </h3>
          <p className="text-white/90 mb-6 max-w-sm">
            Get the full programme details and curriculum insights.
          </p>

          {/* 🟩 GREEN BUTTON (replacing orange) */}
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 bg-[#F37021] hover:bg-[#F37021] transition px-6 py-3 rounded-full font-semibold"
          >
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}

export default CompTestimonials;
