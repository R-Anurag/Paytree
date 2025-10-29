"use client";

import { useEffect, useState } from "react";

interface Merchant {
  id: string;
  name: string;
}

const supportedNetworks = [
  { value: "BSC", label: "BNB Smart Chain (BSC)" },
  { value: "ETH", label: "Ethereum (ETH)" },
  { value: "TRX", label: "Tron (TRX)" },
  { value: "MATIC", label: "Polygon (MATIC)" },
];

const supportedCurrencies = ["USDT", "USDC", "DAI"];

export default function MerchantPage({
  params,
}: {
  params: { username: string };
}) {
  const { username } = params;
  const [merchant, setMerchant] = useState<Merchant | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  // Form states
  const [baseAmount, setBaseAmount] = useState("");
  const [baseCurrency, setBaseCurrency] = useState("USDT");
  const [settledCurrency, setSettledCurrency] = useState("USDT");
  const [networkSymbol, setNetworkSymbol] = useState("BSC");
  const [customerName, setCustomerName] = useState("");
  const [comments, setComments] = useState("");

  // ✅ Fetch merchant details
  useEffect(() => {
    if (!username) return;

    const cleanUsername = decodeURIComponent(username).replace("@", "");
    const fetchMerchant = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/merchant/${cleanUsername}`
        );

        const data = await res.json();
        if (!res.ok || !data.success) {
          console.warn(`Merchant '${cleanUsername}' not found:`, data.message || "Unknown error");
          setError("not_found");
          return;
        }

        setMerchant(data.merchant);
      } catch (err: any) {
        console.warn("Merchant fetch error:", err.message);
        setError("not_found");
      } finally {
        setLoading(false);
      }
    };

    fetchMerchant();
  }, [username]);

  // ✅ Handle payment submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchant) return;

    setProcessing(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/payin/paytreeMe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            merchant: merchant.id,
            baseAmount: parseFloat(baseAmount),
            baseCurrency,
            settledCurrency,
            networkSymbol,
            customerName,
            comments,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Payment initiation failed");
      }

      const payUrl = data.data.paymentURL; 

      if (payUrl) {
        window.location.href = payUrl;
      } else {
        alert("Payment initiated but no redirect URL received.");
      }
    } catch (err: any) {
      console.error("Payment error:", err);
      alert(`❌ ${err.message}`);
    } finally {
      setProcessing(false);
    }
  };

  // ✅ UI
  if (loading)
    return <div className="p-6 text-center">Loading merchant details...</div>;

  if (error)
    return (
      <div className="flex flex-col justify-center items-center min-h-screen text-center">
        <h1 className="text-2xl font-bold mb-3 text-red-600">
          The requested URL was not found on the server.
        </h1>
        <p className="text-gray-600">
          Please contact the merchant for assistance.
        </p>
      </div>
    );

  return (
    <div className="p-6 max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-bold mb-2">
        Pay {merchant?.name || "Merchant"}
      </h1>
      <p className="text-gray-600 mb-6">
        Send crypto payments securely using{" "}
        <span className="font-semibold">Paytree.me</span>
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-50 p-4 rounded-xl shadow-md text-left"
      >
        <h3 className="text-lg font-semibold mb-3 text-center">
          Enter Payment Details
        </h3>

        <label className="block mb-2">
          <span className="text-sm text-gray-700">Customer Name</span>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
            placeholder="Enter your name"
            className="w-full mt-1 p-2 border rounded-md"
          />
        </label>

        <label className="block mb-2">
          <span className="text-sm text-gray-700">Network</span>
          <select
            value={networkSymbol}
            onChange={(e) => setNetworkSymbol(e.target.value)}
            className="w-full mt-1 p-2 border rounded-md"
          >
            {supportedNetworks.map((net) => (
              <option key={net.value} value={net.value}>
                {net.label}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-sm text-gray-700">Base Currency</span>
            <select
              value={baseCurrency}
              onChange={(e) => setBaseCurrency(e.target.value)}
              className="w-full mt-1 p-2 border rounded-md"
            >
              {supportedCurrencies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm text-gray-700">Settled Currency</span>
            <select
              value={settledCurrency}
              onChange={(e) => setSettledCurrency(e.target.value)}
              className="w-full mt-1 p-2 border rounded-md"
            >
              {supportedCurrencies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block mt-2">
          <span className="text-sm text-gray-700">Amount</span>
          <input
            type="number"
            min="0.1"
            step="0.01"
            value={baseAmount}
            onChange={(e) => setBaseAmount(e.target.value)}
            required
            className="w-full mt-1 p-2 border rounded-md"
          />
        </label>

        <label className="block mt-2 mb-4">
          <span className="text-sm text-gray-700">Comments</span>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={2}
            placeholder="Add description or purpose"
            className="w-full mt-1 p-2 border rounded-md"
          />
        </label>

        <button
          type="submit"
          disabled={processing}
          className={`w-full py-2 rounded-md text-white transition ${
            processing
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {processing ? "Processing..." : "Proceed to Pay"}
        </button>
      </form>
    </div>
  );
}
