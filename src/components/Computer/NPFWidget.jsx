import { useEffect, useState } from 'react';

const NPFWidget = () => {
  const [height, setHeight] = useState('480px');
  
  useEffect(() => {
    // Function to update height based on screen size
    const updateHeight = () => {
      if (window.innerWidth < 768) {
        setHeight('480px');
      } else {
        setHeight('480px');
      }
    };
    
    // Set initial height
    updateHeight();
    
    // Add event listener for window resize
    window.addEventListener('resize', updateHeight);
    
    // Load the NopaperForms widget script
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://widgets.in5.nopaperforms.com/emwgts.js";
    document.body.appendChild(script);

    // Apply styles after the widget has loaded
    const applyStyles = () => {
      const iframe = document.querySelector('.npf_wgts iframe');
      if (iframe) {
        iframe.style.height = height;
        iframe.style.minHeight = height;
      }
    };

    // Check multiple times to ensure styles are applied after widget loads
    setTimeout(applyStyles, 500);
    setTimeout(applyStyles, 1000);
    setTimeout(applyStyles, 2000);

    return () => {
      document.body.removeChild(script);
      window.removeEventListener('resize', updateHeight);
    };
  }, [height]);

  return (
    <>
      <style>
        {`
          .npf_wgts {
            height: ${height} !important;
            min-height: ${height} !important;
            width: 100% !important;
          }
          .npf_wgts iframe {
            height: ${height} !important;
            min-height: ${height} !important;
            width: 100% !important;
          }
          
          /* Media queries for responsive height */
          @media (max-width: 767px) {
            .npf_wgts {
              height: 480px !important;
              min-height: 480px !important;
            }
            .npf_wgts iframe {
              height: 480px !important;
              min-height: 480px !important;
            }
          }
          
          @media (min-width: 768px) {
            .npf_wgts {
              height: 480px !important;
              min-height: 480px !important;
            }
            .npf_wgts iframe {
              height: 480px !important;
              min-height: 480px !important;
            }
          }
        `}
      </style>
      <div
        className="npf_wgts w-full bg-[#FCFAEE] border-[#F37021] shadow-xl"
        data-height={height}
        data-w="fa696c7c8f761369fe613b07551b1bf3"
      ></div>
    </>
  );
};

export default NPFWidget;