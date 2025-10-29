'use client';

import { useParams } from 'next/navigation';
import { Loader2, Share2, Info, Copy, Check, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { differenceInSeconds } from 'date-fns';

// Types
interface TransactionResponse {
  success: boolean;
  transactionInfo: {
    orderId: string;
    merchantOrderId: string;
    baseAmount: number;
    baseAmountReceived: number;
    baseCurrency: string;
    settledCurrency: string;
    settledAmountRequested: number;
    settledAmountReceived: number;
    network: string;
    depositAddress: string;
    status: string;
    paymentURL: string;
    customerName: string;
    comments: string;
    createdAt: string;
    expiresAt: string;
    updatedAt: string;
  };
  message: string;
}

// Inline TransactionStatus Component
const TransactionStatus = ({ status }: { status: string }) => {
  const getStatusClasses = () => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'bg-orange-500 text-white hover:bg-orange-600';
      case 'completed':
        return 'bg-green-600 text-white hover:bg-green-700';
      case 'expired':
        return 'bg-red-600 text-white hover:bg-red-700';
      default:
        return 'bg-gray-200 text-gray-800 hover:bg-gray-300';
    }
  };

  return (
    <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold transition-colors ${getStatusClasses()}`}>
      {status}
    </div>
  );
};

// Inline CountdownTimer Component
const CountdownTimer = ({ expiresAt }: { expiresAt: string }) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const expiryDate = new Date(expiresAt);
      const seconds = differenceInSeconds(expiryDate, now);
      return Math.max(0, seconds);
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      
      if (newTimeLeft <= 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiresAt]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <span className="font-mono font-semibold">
      {formatTime(timeLeft)}
    </span>
  );
};

// Inline CopyButton Component
const CopyButton = ({ text, label = 'Copied!' }: { text: string; label?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors"
    >
      {copied ? (
        <Check className="h-4 w-4 text-green-600" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
    </button>
  );
};

// Inline PaymentQRCode Component
const PaymentQRCode = ({ 
  depositAddress, 
  amount, 
  expiresAt 
}: { 
  depositAddress: string; 
  amount: number; 
  expiresAt: string;
}) => {
  const metamaskUrl = `https://metamask.app.link/send/${depositAddress}?value=${amount}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Payment QR Code',
          text: `Send ${amount} USDT to ${depositAddress}`,
          url: metamaskUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    const svg = document.querySelector('.payment-qr-code');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const downloadUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = 'payment-qr-code.png';
            a.click();
            URL.revokeObjectURL(downloadUrl);
          }
        });
      }
      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-center bg-white p-4 rounded-lg">
        <QRCodeSVG
          value={metamaskUrl}
          size={200}
          level="H"
          className="payment-qr-code"
        />
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={handleShare}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <Share2 className="h-4 w-4" />
          Share QR
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <Download className="h-4 w-4" />
          Download QR
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Expires in:</span>
          <CountdownTimer expiresAt={expiresAt} />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-600">
          To Merchant Wallet Address
        </p>
        <div className="flex items-center gap-2 bg-white border rounded-lg p-3">
          <code className="text-xs flex-1 break-all">
            {depositAddress}
          </code>
          <CopyButton text={depositAddress} label="Address copied!" />
        </div>
      </div>
    </div>
  );
};

// Main Transaction Page Component (Next.js App Router)
export default function TransactionPage() {
  const params = useParams();
  const id = params?.id as string;

  const [data, setData] = useState<TransactionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchTransaction = async () => {
      try {
        // setIsLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/payIn/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch transaction');
        }
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransaction();

    // Set up polling for pending transactions
    const intervalId = setInterval(() => {
      if (data?.transactionInfo?.status?.toLowerCase() === 'pending') {
        fetchTransaction();
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, [id, data?.transactionInfo?.status]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm text-gray-600">Loading transaction...</p>
        </div>
      </div>
    );
  }

  if (error || !data?.success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
            <Info className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold">Transaction Not Found</h2>
          <p className="text-sm text-gray-600">
            The transaction you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  const { transactionInfo } = data;
  const isPending = transactionInfo.status.toLowerCase() === 'pending';
  const isCompleted = transactionInfo.status.toLowerCase() === 'completed';
  const isExpired = transactionInfo.status.toLowerCase() === 'expired';

  const getStatusIndicator = () => {
    if (isPending) return '🟠🟠🟠';
    if (isCompleted) return '🟢🟢🟢';
    if (isExpired) return '🔴🔴🔴';
    return '⚪⚪⚪';
  };

  const getStatusText = () => {
    if (isPending) return 'Transaction in Progress';
    if (isCompleted) return 'Transaction Completed';
    if (isExpired) return 'Transaction Expired';
    return 'Transaction Status';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getStatusIndicator()}</span>
              <h1 className="text-xl font-semibold">{getStatusText()}</h1>
            </div>
            <button className="h-10 w-10 inline-flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          {/* Transaction Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Requested by</span>
              <span className="font-medium">{transactionInfo.customerName}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Amount requested</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">{transactionInfo.baseAmount}</span>
                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border">
                  {transactionInfo.baseCurrency}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Amount to pay</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">{transactionInfo.settledAmountRequested}</span>
                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border">
                  {transactionInfo.settledCurrency}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Amount received</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">{transactionInfo.baseAmountReceived}</span>
                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border">
                  {transactionInfo.baseCurrency}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Using network</span>
              <span className="px-2 py-0.5 bg-gray-200 text-gray-800 text-xs rounded">
                {transactionInfo.network}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Order ID</span>
              <div className="flex items-center gap-2">
                <code className="text-xs font-mono">{transactionInfo.orderId.slice(0, 20)}...</code>
                <CopyButton text={transactionInfo.orderId} label="Order ID copied!" />
              </div>
            </div>
          </div>
        </div>

        {/* QR Code Section - Only show for pending transactions */}
        {isPending && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <PaymentQRCode
              depositAddress={transactionInfo.depositAddress}
              amount={transactionInfo.baseAmount}
              expiresAt={transactionInfo.expiresAt}
            />
          </div>
        )}

        {/* Status Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Status</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
            <TransactionStatus status={transactionInfo.status} />
          </div>

          {transactionInfo.comments && (
            <div className="mt-4 p-3 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-600">{transactionInfo.comments}</p>
            </div>
          )}
        </div>

        {/* Additional Actions */}
        {isPending && (
          <div className="bg-white rounded-lg shadow-sm p-4">
            <button className="w-full flex items-center justify-between text-sm hover:bg-gray-50 rounded-lg p-3 transition-colors">
              <span>Find Missing Transactions</span>
              <span>→</span>
            </button>
          </div>
        )}

        {/* Footer Branding */}
        <div className="text-center py-6">
          <h2 className="text-3xl font-bold tracking-wider">
            <span className="text-blue-600">T</span>
            <span className="text-orange-500">Y</span>
            <span className="text-green-600">L</span>
            <span className="text-red-600">T</span>
          </h2>
        </div>
      </div>
    </div>
  );
}
