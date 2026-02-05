import { useState, useEffect, useMemo } from "react";
import backgroundImage from "../../assets/images/bg-mba-icem.jpg";
import brochurePDF from "../../assets/images/bg-mba-icem.jpg";
import NPFWidget from "./NPFWidget";

function CompHero() {
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const words = useMemo(() => ["Insight.", "Impact."], []);

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentText === currentWord) {
          setTimeout(() => setIsDeleting(true), 1000);
        } else {
          setCurrentText(currentWord.slice(0, currentText.length + 1));
        }
      } else {
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        } else {
          setCurrentText(currentWord.slice(0, currentText.length - 1));
        }
      }
    }, isDeleting ? 80 : 120);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  // Download Brochure
  const handleDownloadBrochure = () => {
    const link = document.createElement("a");
    link.href = brochurePDF;
    link.download = "ICEM_MBA_Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* HERO */}
      <section
        className="relative min-h-[85vh] bg-cover bg-center flex items-center text-white"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl px-6 sm:px-10 md:px-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-3xl">
            Marketing Skills Built on{" "}
            <span className="block">
              {currentText}
              <span className="ml-1 animate-blink">|</span>
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl max-w-2xl text-white/90">
            Become a data-driven, consumer-centric marketing leader skilled in
            brand strategy, digital marketing, and growth across traditional and
            emerging business platforms.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={handleDownloadBrochure}
              className="bg-[#F37021] px-6 py-3 rounded-md font-medium hover:bg-[#ff8a3d] transition"
            >
              Download Brochure
            </button>

            <button
              onClick={() => setOpen(true)}
              className="bg-white text-black px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur">
          <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl p-6 rounded-xl shadow-xl">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-3 text-white text-2xl"
            >
              ×
            </button>

            {/* Form */}
            <NPFWidget />
          </div>
        </div>
      )}
    </>
  );
}

export default CompHero;