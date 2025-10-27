"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MerchantSettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Merchant Settings</h1>
          <p className="text-muted-foreground mt-1">Configure merchant account settings and preferences</p>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="api">API Keys</TabsTrigger>
            <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
            <TabsTrigger value="fees">Fee Structure</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Business Name</label>
                    <input
                      type="text"
                      placeholder="Enter business name"
                      className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Contact Email</label>
                    <input
                      type="email"
                      placeholder="Enter contact email"
                      className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                    />
                  </div>
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>API Keys</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { name: "Live Key", key: "pk_live_••••••••••••••••", created: "2024-01-15" },
                    { name: "Test Key", key: "pk_test_••••••••••••••••", created: "2024-01-10" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.key}</p>
                        <p className="text-xs text-muted-foreground mt-1">Created: {item.created}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Regenerate
                      </Button>
                    </div>
                  ))}
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Generate New Key</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="webhooks" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Webhook Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Webhook URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/webhooks"
                    className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Events to Subscribe</label>
                  <div className="mt-2 space-y-2">
                    {["transaction.completed", "transaction.failed", "settlement.processed"].map((event) => (
                      <label key={event} className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm text-foreground">{event}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save Webhook</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Fee Structure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { currency: "BTC", fee: "0.5%" },
                    { currency: "ETH", fee: "0.75%" },
                    { currency: "USDT", fee: "0.25%" },
                  ].map((item) => (
                    <div
                      key={item.currency}
                      className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border"
                    >
                      <span className="text-sm font-medium text-foreground">{item.currency}</span>
                      <span className="text-sm text-muted-foreground">{item.fee}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
