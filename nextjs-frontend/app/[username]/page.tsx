import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface TyltWallet {
  network: string;
  address: string;
}

interface MerchantData {
  name: string;
  username: string;
  tyltWallets: TyltWallet[];
}

export default function MerchantPage() {
  const router = useRouter();
  const { username } = router.query;

  const [merchant, setMerchant] = useState<MerchantData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;
    const cleanUsername = (username as string).replace("@", "");

    const fetchMerchant = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/merchant/${cleanUsername}`
        );

        const data = await res.json();
        if (!data.success) throw new Error(data.message);
        setMerchant(data.merchant);
      } catch (err: any) {
        setError(err.message || "User not found");
      } finally {
        setLoading(false);
      }
    };

    fetchMerchant();
  }, [username]);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-red-500 text-center">{error}</div>;
  if (!merchant) return null;

  return (
    <div className="p-6 max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-bold mb-2">
        Pay {merchant.name || merchant.username}
      </h1>

      <p className="text-gray-600 mb-4">
        Send crypto payments using Tylt Gateway
      </p>

      <div className="border rounded-xl p-4 shadow-md">
        <h3 className="text-lg font-semibold mb-2">Wallet Addresses</h3>
        {merchant.tyltWallets.map((w) => (
          <div key={w.network} className="border-b py-2">
            <strong>{w.network}</strong>: {w.address}
          </div>
        ))}
      </div>
    </div>
  );
}
