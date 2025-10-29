"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    google?: any;
  }
}

export default function GoogleLoginButton() {
  useEffect(() => {
    // Load Google Identity Services script dynamically
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: "YOUR_GOOGLE_CLIENT_ID",
          callback: handleCredentialResponse,
        });

        window.google.accounts.id.renderButton(
          document.getElementById("googleSignInDiv"),
          {
            theme: "outline",
            size: "large",
            shape: "rectangular",
            text: "signin_with",
          }
        );
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Handle credential response
  const handleCredentialResponse = (response: any) => {
    console.log("Encoded JWT ID token:", response.credential);
    // You can send this token to your Next.js backend for verification
  };

  return (
    <div className="flex justify-center mt-6">
      <div id="googleSignInDiv"></div>
    </div>
  );
}
