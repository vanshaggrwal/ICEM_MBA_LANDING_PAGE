import { useEffect, useState } from "react";
import logo from "../assets/images/Icem-footer-logo.png";

function Footer() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleLinkClick = () => {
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

  useEffect(() => {
    // Dynamically inject Font Awesome CDN
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css";
    document.head.appendChild(link);

    // Cleanup when the component is unmounted
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="font-baskerville-regualr flex flex-col">
      <div className="bg-gray-100 px-8 md:px-16 text-black py-2 rounded-tl-4xl rounded-tr-4xl flex-grow">
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 mt-6">
          {/* Left Column */}
          <div className="space-y-1">
            <div className="flex flex-col justify-between h-full">
              {/* Logo Section */}
              <div className="flex mb-4 items-center justify-center">
                <img src={logo} alt="ICEM Logo" className="w-full" />
              </div>

              {/* Rest of the Content */}
              <div className="text-sm space-y-6">
                <div className="flex items-center space-x-2">
                  <i className="fas fa-map-marker-alt text-xl hover:text-blue-500"></i>
                  <div>
                    <p> Indira Chanakya Campus (ICC)</p>
                    <p>S.No. 64,65, Gat No. 276 At Post : Parandwadi,</p>
                    <p>
                      Near Somatne phata, Tal. : Maval, Dist. Pune – 410 506
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="fas fa-phone-alt text-xl hover:text-black"></i>
                  <div>
                    <a href="tel:02114661500" className="hover:text-black" onClick={handleLinkClick}>
                      02114 – 661500
                    </a>
                    <span> / </span>
                    <a href="tel:02114661666" className="hover:text-black" onClick={handleLinkClick}>
                      666
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="fas fa-envelope text-xl hover:text-gray-500"></i>
                  <div>
                    <a href="mailto:info@indiraedu.com" className="hover:text-gray-600" onClick={handleLinkClick}>
                      info@indiraedu.com
                    </a>
                  </div>
                </div>
                <div className="flex space-x-4 text-xl mb-4">
                  <a
                    href="https://www.facebook.com/ICEM.AVIRAT"
                    aria-label="Facebook"
                    className="hover:text-blue-600"
                    onClick={handleLinkClick}
                  >
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a
                    href="https://www.instagram.com/icem_pune"
                    aria-label="Instagram"
                    className="hover:text-pink-600"
                    onClick={handleLinkClick}
                  >
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/indira-college-of-engineering-and-management-pune/about/"
                    aria-label="LinkedIn"
                    className="hover:text-blue-700"
                    onClick={handleLinkClick}
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a
                    href="https://twitter.com/igipune"
                    aria-label="Twitter"
                    className="hover:text-blue-400"
                    onClick={handleLinkClick}
                  >
                    <i className="fab fa-twitter"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Middle Column */}
          <div className="space-y-6">
            <h3 className="text-2xl text-[#023b5e] font-bold">
              Important Links
            </h3>
            {/* Grid layout for links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-8">
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  Staff Grievance Form
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  Women Welfare Policy
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  Anti Ragging Policy
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  Faculty Application Form
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  SPPU
                </a>
              </div>
              <div className="space-y-8">
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  AICTE
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  DTE
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  MahaDBT
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  MANDATORY DISCLOSURE
                </a>
                <a href="#" className="block text-gray-500 hover:text-gray-400" onClick={handleLinkClick}>
                  AICTE APPROVAL
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-[#023b5e] py-4 px-8 md:px-16 text-left text-white text-sm mt-auto">
        <p>© 2025. Indira College of Engineering and Management.</p>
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

export default Footer;
