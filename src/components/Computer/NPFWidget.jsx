import { useEffect } from 'react';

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
      data-height="480px"  // Increased height from 400px to 600px
      data-w="461cd0a290146eddc5f8ea4007571517"
    ></div>
  );
};

export default NPFWidget;
