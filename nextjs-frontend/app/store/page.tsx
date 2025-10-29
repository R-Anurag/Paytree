"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, Eye, ExternalLink, Palette, Settings, Loader2 } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { storeApi } from "@/services/storeApi";

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  isActive: boolean;
}

interface StoreConfig {
  storeName: string;
  bio: string;
  theme: string;
  userId: string;
}

export default function StorePage() {
  const [services, setServices] = useState<Service[]>([]);
  const [storeConfig, setStoreConfig] = useState<StoreConfig>({
    storeName: "",
    bio: "",
    theme: "default",
    userId: ""
  });
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newService, setNewService] = useState({
    title: "",
    description: "",
    price: 0,
    currency: "USDT"
  });

  useEffect(() => {
    fetchUserAndStoreData();
  }, []);

  const fetchUserAndStoreData = async () => {
    try {
      // First get current user
      const userRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/me`, {
        credentials: 'include'
      });
      const userData = await userRes.json();
      
      if (userData.success) {
        setCurrentUser(userData.user);
        // Set userId in store config
        setStoreConfig(prev => ({ ...prev, userId: userData.user.username || userData.user._id }));
      }
      
      // Then fetch store data
      await fetchStoreData();
    } catch (error) {
      console.error('Failed to fetch user data:', error);
      await fetchStoreData();
    }
  };

  const fetchStoreData = async () => {
    try {
      setLoading(true);
      
      // First try to get config
      const configRes = await storeApi.getConfig();
      if (configRes && configRes.data) {
        setStoreConfig(configRes.data);
        
        // Only fetch services if store exists
        const servicesRes = await storeApi.getServices();
        if (servicesRes && servicesRes.success) {
          setServices(servicesRes.data || []);
        }
      } else {
        // Store doesn't exist yet - use default config
        console.log('Store not found - user needs to create one');
      }
    } catch (error) {
      console.error('Failed to fetch store data:', error);
      // Don't show error for missing store - it's expected for new users
    } finally {
      setLoading(false);
    }
  };

  const saveStoreConfig = async () => {
    if (!storeConfig.storeName || storeConfig.storeName.trim().length < 3) {
      alert('Store name must be at least 3 characters long');
      return;
    }

    try {
      setSaving(true);
      
      // Only send the fields that the backend expects
      const configData = {
        storeName: storeConfig.storeName.trim(),
        bio: storeConfig.bio.trim(),
        theme: storeConfig.theme
      };
      
      // Try to update first, if fails then create
      let res = await storeApi.updateConfig(configData);
      
      if (!res.success && res.message?.includes('not found')) {
        // Store doesn't exist, create it
        res = await storeApi.createConfig(configData);
      }
      
      if (res.success) {
        alert('Store configuration saved!');
        // Refresh store data
        fetchStoreData();
      } else {
        console.error('Store save error:', res);
        alert(`Error: ${res.message || 'Failed to save configuration'}`);
      }
    } catch (error) {
      console.error('Failed to save store config:', error);
      alert('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  const addService = async () => {
    if (!newService.title || !newService.description || newService.price <= 0) {
      alert('Please fill all fields with valid data');
      return;
    }
    
    try {
      const res = await storeApi.addService({ ...newService, isActive: true });
      
      if (res.success) {
        setServices([...services, res.data]);
        setNewService({ title: "", description: "", price: 0, currency: "USDT" });
        setIsAddingService(false);
      } else {
        alert(res.message || 'Failed to add service');
      }
    } catch (error) {
      console.error('Failed to add service:', error);
      alert('Failed to add service');
    }
  };

  const deleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    
    try {
      const res = await storeApi.deleteService(id);
      
      if (res.success) {
        setServices(services.filter(s => s.id !== id));
      } else {
        alert(res.message || 'Failed to delete service');
      }
    } catch (error) {
      console.error('Failed to delete service:', error);
      alert('Failed to delete service');
    }
  };
  
  const toggleService = async (id: string) => {
    try {
      const res = await storeApi.toggleService(id);
      
      if (res.success) {
        setServices(services.map(s => 
          s.id === id ? { ...s, isActive: !s.isActive } : s
        ));
      }
    } catch (error) {
      console.error('Failed to toggle service:', error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-8 space-y-8">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h1 className="text-2xl font-semibold text-gray-900">Store Management</h1>
                <p className="text-gray-600">Manage your digital storefront and services</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="gap-2 border-gray-200 hover:bg-gray-50">
                  <Eye className="h-4 w-4" />
                  Preview
                </Button>
                <Button 
                  size="sm"
                  className="gap-2 bg-blue-600 hover:bg-blue-700"
                  onClick={() => window.open(`http://localhost:3000/store/${currentUser?.username || currentUser?._id}`, '_blank')}
                  disabled={!currentUser}
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit Store
                </Button>
              </div>
            </div>

            {/* Store Configuration */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-medium text-gray-900">Store Configuration</h2>
                <p className="text-sm text-gray-600 mt-1">Basic information about your store</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Store Name</Label>
                    <Input
                      value={storeConfig.storeName}
                      onChange={(e) => setStoreConfig({...storeConfig, storeName: e.target.value})}
                      placeholder="My Awesome Store"
                      className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Store URL</Label>
                    <div className="flex rounded-md border border-gray-200 overflow-hidden">
                      <span className="flex items-center px-3 bg-gray-50 text-sm text-gray-600 border-r border-gray-200">
                        localhost:3000/store/
                      </span>
                      <Input
                        value={currentUser?.username || currentUser?._id || "loading..."}
                        readOnly
                        className="border-0 bg-gray-50 text-gray-600 focus:ring-0"
                      />
                    </div>
                    <p className="text-xs text-gray-500">Your unique store URL</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Description</Label>
                  <Textarea
                    value={storeConfig.bio}
                    onChange={(e) => setStoreConfig({...storeConfig, bio: e.target.value})}
                    placeholder="Tell your customers about your services..."
                    rows={3}
                    className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 resize-none"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button 
                    onClick={saveStoreConfig} 
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                  <Button variant="outline" className="gap-2 border-gray-200 hover:bg-gray-50">
                    <Palette className="h-4 w-4" />
                    Themes
                  </Button>
                </div>
              </div>
            </div>

            {/* Services Management */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">Services & Products</h2>
                    <p className="text-sm text-gray-600 mt-1">Manage your offerings</p>
                  </div>
                  <Button 
                    onClick={() => setIsAddingService(true)} 
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4" />
                    Add Service
                  </Button>
                </div>
              </div>
              <div className="p-6">
                {/* Add Service Form */}
                {isAddingService && (
                  <div className="mb-6 p-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Add New Service</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">Service Title</Label>
                          <Input
                            value={newService.title}
                            onChange={(e) => setNewService({...newService, title: e.target.value})}
                            placeholder="Web Development"
                            className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </div>
                        <div className="flex gap-3">
                          <div className="flex-1 space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Price</Label>
                            <Input
                              type="number"
                              value={newService.price}
                              onChange={(e) => setNewService({...newService, price: parseFloat(e.target.value)})}
                              placeholder="100"
                              className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Currency</Label>
                            <select
                              value={newService.currency}
                              onChange={(e) => setNewService({...newService, currency: e.target.value})}
                              className="flex h-10 w-20 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-blue-500"
                            >
                              <option value="USDT">USDT</option>
                              <option value="USDC">USDC</option>
                              <option value="DAI">DAI</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Description</Label>
                        <Textarea
                          value={newService.description}
                          onChange={(e) => setNewService({...newService, description: e.target.value})}
                          placeholder="Describe your service..."
                          rows={2}
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500 resize-none"
                        />
                      </div>
                      <div className="flex gap-3 pt-2">
                        <Button onClick={addService} className="bg-blue-600 hover:bg-blue-700">Add Service</Button>
                        <Button variant="outline" onClick={() => setIsAddingService(false)} className="border-gray-200 hover:bg-gray-50">Cancel</Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Services List */}
                <div className="space-y-4">
                  {services.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Plus className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-gray-600 text-sm">No services added yet</p>
                      <p className="text-gray-500 text-xs mt-1">Create your first service to get started</p>
                    </div>
                  ) : (
                    services.map((service) => (
                      <div key={service.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-medium text-gray-900">{service.title}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                service.isActive 
                                  ? 'bg-green-100 text-green-700 border border-green-200' 
                                  : 'bg-gray-100 text-gray-600 border border-gray-200'
                              }`}>
                                {service.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{service.description}</p>
                            <div className="flex items-center gap-4">
                              <span className="text-lg font-semibold text-blue-600">
                                {service.price} {service.currency}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 ml-4">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200">
                              <Edit className="h-4 w-4 text-gray-600" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => deleteService(service.id)}
                              className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}