"use client";

import { useEffect, useState, use } from "react";
import "./animations.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, ShoppingCart, User, Mail, Phone, CreditCard } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
}

interface StoreData {
  storeName: string;
  bio: string;
  theme: string;
  username: string;
  merchantId: string;
  services: Service[];
}

interface PaymentForm {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export default function PublicStorePage({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = use(params);
  const [store, setStore] = useState<StoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [paymentForm, setPaymentForm] = useState<PaymentForm>({
    customerName: "",
    customerEmail: "",
    customerPhone: ""
  });
  const [processing, setProcessing] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchStore();
  }, [resolvedParams.username]);

  const fetchStore = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/public/store/${resolvedParams.username}`
      );
      const data = await response.json();

      if (data.success) {
        setStore(data.data);
      } else {
        setError(data.message || "Store not found");
      }
    } catch (error) {
      console.error("Failed to fetch store:", error);
      setError("Failed to load store");
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setDialogOpen(true);
  };

  const handlePayment = async () => {
    if (!selectedService || !store) return;

    if (!paymentForm.customerName.trim()) {
      alert("Please enter your name");
      return;
    }

    try {
      setProcessing(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/public/store/${store.username}/service/${selectedService.id}/pay`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(paymentForm)
        }
      );

      const data = await response.json();

      if (data.success && data.data.paymentURL) {
        window.location.href = data.data.paymentURL;
      } else {
        alert(data.message || "Failed to create payment");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Failed to process payment");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Store Not Found</h1>
          <p className="text-gray-600">{error || "The requested store does not exist."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-800 via-gray-700 to-gray-600">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        {/* Floating Glass Elements */}
        <div className="absolute top-32 left-16 w-64 h-64 bg-gradient-to-br from-amber-200/15 to-blue-200/10 rounded-full backdrop-blur-3xl border border-white/20 animate-float-slow"></div>
        <div className="absolute top-64 right-24 w-48 h-48 bg-gradient-to-br from-blue-200/12 to-gray-300/8 rounded-full backdrop-blur-3xl border border-white/15 animate-float-delayed"></div>
        <div className="absolute bottom-32 left-1/3 w-56 h-56 bg-gradient-to-br from-gray-200/10 to-amber-200/12 rounded-full backdrop-blur-3xl border border-white/10 animate-float-reverse"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        {/* Store Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-gray-900/50 rounded-[2rem] p-12 border border-gray-600/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
            <div className="relative z-10">
              <h1 className="text-6xl font-light mb-4 text-gray-100 tracking-tight">
                {store.storeName}
              </h1>
              <p className="text-xl text-blue-300 mb-6 font-light">@{store.username}</p>
              {store.bio && (
                <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed font-light">{store.bio}</p>
              )}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {store.services.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <div className="backdrop-blur-xl bg-gray-900/40 rounded-3xl p-12 border border-gray-600/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
                <p className="text-xl text-gray-300 font-light">No services available at the moment.</p>
              </div>
            </div>
          ) : (
            store.services.map((service, index) => (
              <div
                key={service.id}
                className="group cursor-pointer transition-all duration-700 hover:scale-[1.02] hover:-translate-y-2"
                onClick={() => handleServiceSelect(service)}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="backdrop-blur-xl bg-gray-900/60 rounded-3xl p-8 border border-gray-600/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:bg-gray-800/70 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.4)] transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <h3 className="text-xl font-medium text-gray-100 group-hover:text-white transition-colors leading-tight">
                        {service.title}
                      </h3>
                      <div className="backdrop-blur-sm bg-amber-100/50 rounded-2xl px-4 py-2 border border-amber-200/40">
                        <span className="text-sm font-medium text-amber-800">
                          {service.price} {service.currency}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-8 leading-relaxed font-light">{service.description}</p>
                    
                    <button className="w-full bg-blue-600/80 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-3 backdrop-blur-sm">
                      <ShoppingCart className="h-5 w-5" />
                      Purchase Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Payment Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-2xl bg-gray-900/95 backdrop-blur-2xl border border-gray-600/40 shadow-[0_16px_48px_0_rgba(0,0,0,0.6)] rounded-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-3xl font-light text-gray-100 mb-6">
                Service Details & Purchase
              </DialogTitle>
            </DialogHeader>
            
            {selectedService && (
              <div className="space-y-6">
                {/* Service Summary */}
                <div className="bg-gray-800/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-600/40 mb-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-100 mb-4 text-2xl">{selectedService.title}</h3>
                      <p className="text-gray-300 mb-6 font-light leading-relaxed text-lg">{selectedService.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-600/30">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Total Amount</p>
                      <span className="text-3xl font-light text-amber-400">
                        {selectedService.price} {selectedService.currency}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm mb-1">Service by</p>
                      <p className="text-gray-200 font-medium">{store.storeName}</p>
                    </div>
                  </div>
                </div>

                {/* Customer Information Form */}
                <div className="bg-gray-800/40 backdrop-blur-sm rounded-3xl p-8 border border-gray-600/30 mb-8">
                  <h4 className="text-xl font-medium text-gray-100 mb-6">Customer Information</h4>
                  <div className="space-y-6">
                  <div>
                    <Label htmlFor="customerName" className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                      <User className="h-5 w-5 text-blue-400" />
                      Full Name *
                    </Label>
                    <Input
                      id="customerName"
                      value={paymentForm.customerName}
                      onChange={(e) => setPaymentForm({
                        ...paymentForm,
                        customerName: e.target.value
                      })}
                      placeholder="Enter your full name"
                      required
                      className="border-gray-600/60 focus:border-blue-400 focus:ring-blue-400/20 bg-gray-700/60 backdrop-blur-sm rounded-xl py-4 font-light text-gray-100 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <Label htmlFor="customerEmail" className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                      <Mail className="h-5 w-5 text-blue-400" />
                      Email (Optional)
                    </Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      value={paymentForm.customerEmail}
                      onChange={(e) => setPaymentForm({
                        ...paymentForm,
                        customerEmail: e.target.value
                      })}
                      placeholder="your@email.com"
                      className="border-gray-600/60 focus:border-blue-400 focus:ring-blue-400/20 bg-gray-700/60 backdrop-blur-sm rounded-xl py-4 font-light text-gray-100 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <Label htmlFor="customerPhone" className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                      <Phone className="h-5 w-5 text-blue-400" />
                      Phone (Optional)
                    </Label>
                    <Input
                      id="customerPhone"
                      value={paymentForm.customerPhone}
                      onChange={(e) => setPaymentForm({
                        ...paymentForm,
                        customerPhone: e.target.value
                      })}
                      placeholder="+1 (555) 123-4567"
                      className="border-gray-600/60 focus:border-blue-400 focus:ring-blue-400/20 bg-gray-700/60 backdrop-blur-sm rounded-xl py-4 font-light text-gray-100 placeholder-gray-400"
                    />
                  </div>
                  </div>
                </div>

                {/* Payment Button */}
                <button
                  onClick={handlePayment} 
                  disabled={processing || !paymentForm.customerName.trim()}
                  className="w-full bg-blue-600/90 hover:bg-blue-700 disabled:bg-gray-400/60 text-white font-medium py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-3 text-lg backdrop-blur-sm"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5" />
                      Pay {selectedService.price} {selectedService.currency}
                    </>
                  )}
                </button>

                <div className="text-center">
                  <p className="text-xs text-gray-400 flex items-center justify-center gap-2 font-light">
                    <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                    Secure payment powered by PayTree
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Footer */}
        <div className="text-center mt-20">
          <div className="backdrop-blur-xl bg-gray-900/30 rounded-3xl p-8 border border-gray-600/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]">
            <p className="text-gray-400 text-sm font-light">
              Powered by <span className="font-medium text-amber-400">PayTree</span> • Secure Crypto Payments
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}