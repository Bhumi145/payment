import { useState, useEffect } from "react";

const useRazorpay = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const scriptId = "razorpay-script";
    if (document.getElementById(scriptId)) {
      setLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setLoaded(true);
    script.onerror = () => console.error("Razorpay SDK failed to load.");
    document.body.appendChild(script);
  }, []);

  return loaded;
};

export default useRazorpay;
