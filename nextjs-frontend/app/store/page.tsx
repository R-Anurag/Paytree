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
    fetchStoreData();
  }, []);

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
    try {
      setSaving(true);
      const res = await storeApi.updateConfig(storeConfig);
      
      if (res.success) {
        alert('Store configuration saved!');
      } else {
        alert(res.message || 'Failed to save configuration');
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
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">PayTree Store</h1>
                <p className="text-muted-foreground">Create your link-tree style e-commerce store</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2">
                  <Eye className="h-4 w-4" />
                  Preview Store
                </Button>
                <Button 
                  className="gap-2"
                  onClick={() => window.open(`https://store.paytree.network/@${storeConfig.userId}`, '_blank')}
                  disabled={!storeConfig.userId}
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit Store
                </Button>
              </div>
            </div>

            {/* Store Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Store Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Store Name</Label>
                    <Input
                      value={storeConfig.storeName}
                      onChange={(e) => setStoreConfig({...storeConfig, storeName: e.target.value})}
                      placeholder="My Awesome Store"
                    />
                  </div>
                  <div>
                    <Label>Store URL</Label>
                    <div className="flex">
                      <span className="flex items-center px-3 bg-muted text-sm">store.paytree.network/@</span>
                      <Input
                        value={storeConfig.userId}
                        onChange={(e) => setStoreConfig({...storeConfig, userId: e.target.value})}
                        placeholder="username"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <Label>Bio/Description</Label>
                  <Textarea
                    value={storeConfig.bio}
                    onChange={(e) => setStoreConfig({...storeConfig, bio: e.target.value})}
                    placeholder="Tell your customers about your services..."
                    rows={3}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveStoreConfig}>Save Configuration</Button>
                  <Button variant="outline" className="gap-2">
                    <Palette className="h-4 w-4" />
                    Customize Theme
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Services Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Services & Products</CardTitle>
                  <Button onClick={() => setIsAddingService(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Service
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Add Service Form */}
                {isAddingService && (
                  <Card className="mb-4 border-dashed">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Service Title</Label>
                          <Input
                            value={newService.title}
                            onChange={(e) => setNewService({...newService, title: e.target.value})}
                            placeholder="Web Development"
                          />
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <Label>Price</Label>
                            <Input
                              type="number"
                              value={newService.price}
                              onChange={(e) => setNewService({...newService, price: parseFloat(e.target.value)})}
                              placeholder="100"
                            />
                          </div>
                          <div>
                            <Label>Currency</Label>
                            <select
                              value={newService.currency}
                              onChange={(e) => setNewService({...newService, currency: e.target.value})}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
                            >
                              <option value="USDT">USDT</option>
                              <option value="USDC">USDC</option>
                              <option value="DAI">DAI</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Label>Description</Label>
                        <Textarea
                          value={newService.description}
                          onChange={(e) => setNewService({...newService, description: e.target.value})}
                          placeholder="Describe your service..."
                          rows={2}
                        />
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button onClick={addService}>Add Service</Button>
                        <Button variant="outline" onClick={() => setIsAddingService(false)}>Cancel</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Services List */}
                <div className="space-y-3">
                  {services.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No services added yet. Create your first service to get started!</p>
                    </div>
                  ) : (
                    services.map((service) => (
                      <Card key={service.id} className="border-l-4 border-l-primary">
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold">{service.title}</h3>
                              <p className="text-sm text-muted-foreground">{service.description}</p>
                              <p className="text-lg font-bold text-primary mt-1">
                                {service.price} {service.currency}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                service.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                              }`}>
                                {service.isActive ? 'Active' : 'Inactive'}
                              </span>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => deleteService(service.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}