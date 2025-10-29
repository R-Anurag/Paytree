"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, MapPin, Calendar, Shield } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    joinDate: "",
    role: "",
    merchantId: "",
    username: "",
    signupStep: 1,
    isSignupComplete: false,
    businessInfo: {},
    tyltWallet: {}
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/me`, {
        credentials: 'include'
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        console.log('Fetched user data:', data.user); // Debug log
        setUser({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          location: (data.user.businessInfo?.city && data.user.businessInfo?.state) ? 
            data.user.businessInfo.city + ", " + data.user.businessInfo.state : "",
          joinDate: new Date(data.user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          role: "Merchant",
          merchantId: data.user.merchantId || "",
          username: data.user.username || "",
          signupStep: data.user.signupStep || 1,
          isSignupComplete: data.user.isSignupComplete || false,
          businessInfo: data.user.businessInfo || {},
          tyltWallet: data.user.tyltWallet || {}
        });
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/user/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          name: user.name,
          phone: user.phone,
          location: user.location
        })
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        alert('Profile updated successfully!');
        setIsEditing(false);
      } else {
        alert(data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 flex items-center justify-center">
        <div className="text-white text-lg">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light text-white tracking-tight mb-2">Profile</h1>
          <p className="text-gray-400">Manage your account information</p>
        </div>

        {/* Profile Card */}
        <Card className="bg-white/10 backdrop-blur-xl border-white/20">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-white/25 via-blue-500/10 to-white/5 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 shadow-2xl mb-4">
              <span className="text-white text-2xl font-medium">
                {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </span>
            </div>
            <CardTitle className="text-white text-2xl">{user.name || 'Loading...'}</CardTitle>
            <CardDescription className="text-gray-400">{user.email}</CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-white flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-gray-300">Full Name</Label>
                    {isEditing ? (
                      <Input
                        value={user.name}
                        onChange={(e) => setUser({...user, name: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    ) : (
                      <p className="text-white bg-white/5 p-2 rounded border border-white/10">{user.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label className="text-gray-300 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </Label>
                    {isEditing ? (
                      <Input
                        value={user.email}
                        onChange={(e) => setUser({...user, email: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    ) : (
                      <>
                        <p className="text-white bg-white/5 p-2 rounded border border-white/10">{user.email}</p>
                        <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                      </>
                    )}
                  </div>
                  
                  <div>
                    <Label className="text-gray-300 flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone
                    </Label>
                    {isEditing ? (
                      <Input
                        value={user.phone}
                        onChange={(e) => setUser({...user, phone: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    ) : (
                      <p className="text-white bg-white/5 p-2 rounded border border-white/10">{user.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Account Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-white flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Account Information
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-gray-300 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Location
                    </Label>
                    {isEditing ? (
                      <Input
                        value={user.location}
                        onChange={(e) => setUser({...user, location: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    ) : (
                      <p className="text-white bg-white/5 p-2 rounded border border-white/10">{user.location}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label className="text-gray-300 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Member Since
                    </Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">{user.joinDate}</p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Merchant ID</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">{user.merchantId}</p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Username</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">@{user.username}</p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Signup Progress</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">
                      Step {user.signupStep} of 3 {user.isSignupComplete ? '(Complete)' : '(In Progress)'}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Business & Wallet Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-white flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Business & Wallet
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-gray-300">Business Name</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">
                      {user.businessInfo?.businessName || 'Not provided'}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Business Type</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">
                      {user.businessInfo?.businessType || 'Not provided'}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Wallet Network</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10">
                      {user.tyltWallet?.network || 'Not configured'}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Wallet Address</Label>
                    <p className="text-white bg-white/5 p-2 rounded border border-white/10 text-xs font-mono">
                      {user.tyltWallet?.address ? 
                        `${user.tyltWallet.address.slice(0, 8)}...${user.tyltWallet.address.slice(-8)}` : 
                        'Not configured'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="bg-white/20" />

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              {isEditing ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-white text-black hover:bg-gray-100"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </>
              ) : (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="bg-white text-black hover:bg-gray-100"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}