"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2, AlertCircle } from "lucide-react";

export default function RedirectPaymentPage() {
  const { paymentId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAndRedirect = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/transactions/payment/${paymentId}`);
        const data = await res.json();
        console.log("paymentId:",paymentId);
        console.log("paymenturl:",data);

        if (data.success && data.paymentUrl) {
          window.location.href = data.paymentUrl; // Redirect to the payment URL
        } else {
          throw new Error(data.message || "Invalid payment link");
        }
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    if (paymentId) fetchAndRedirect();
  }, [paymentId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-2 text-gray-700">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm">Fetching your payment link...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="bg-white shadow-md rounded-lg p-6 text-center max-w-sm">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-red-600 mb-2">Payment Link Error</h2>
          <p className="text-sm text-gray-600">{error}</p>
          <p className="text-xs text-gray-400 mt-4">Please verify your payment link or contact support.</p>
        </div>
      </div>
    );
  }

  return null; // Redirect handled already
}
