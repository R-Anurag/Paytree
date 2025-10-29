"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SettlementConfigPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settlement Configuration</h1>
          <p className="text-muted-foreground mt-1">Configure settlement rules and payout settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Settlement Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Settlement Frequency</label>
                <select className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Settlement Time (UTC)</label>
                <input
                  type="time"
                  className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                  defaultValue="02:00"
                />
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Save Schedule</Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Payout Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {["Bank Transfer", "Crypto Wallet", "PayPal"].map((method) => (
                  <label
                    key={method}
                    className="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-secondary/30"
                  >
                    <input type="radio" name="payout" className="w-4 h-4" defaultChecked={method === "Bank Transfer"} />
                    <span className="text-sm text-foreground">{method}</span>
                  </label>
                ))}
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Configure Method
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border lg:col-span-2">
            <CardHeader>
              <CardTitle>Minimum Settlement Amount</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {["BTC", "ETH", "USDT"].map((currency) => (
                  <div key={currency}>
                    <label className="text-sm font-medium text-foreground">{currency}</label>
                    <input
                      type="number"
                      placeholder="0.00"
                      className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground"
                    />
                  </div>
                ))}
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Update Minimums</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
