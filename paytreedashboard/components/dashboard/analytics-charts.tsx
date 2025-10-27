"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function TransactionVolumeChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Transaction Volume (Last 24h)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end gap-2 h-48">
            {[2400, 1398, 9800, 3908, 4800, 3800, 4300].map((value, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-primary to-primary/50 rounded-t"
                  style={{ height: `${(value / 10000) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{i * 4}:00</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground">Avg Volume</p>
              <p className="text-lg font-semibold text-foreground">$4,614</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Peak Volume</p>
              <p className="text-lg font-semibold text-foreground">$9,800</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function PaymentMethodChart() {
  const methods = [
    { name: "Bitcoin", value: 35, color: "bg-blue-500" },
    { name: "Ethereum", value: 28, color: "bg-purple-500" },
    { name: "USDT", value: 22, color: "bg-green-500" },
    { name: "Other", value: 15, color: "bg-gray-500" },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Payment Method Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {methods.map((method) => (
            <div key={method.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{method.name}</span>
                <span className="text-sm font-semibold text-foreground">{method.value}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div className={`${method.color} h-full rounded-full`} style={{ width: `${method.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function GeographicDistributionChart() {
  const geoData = [
    { country: "USA", volume: 4200 },
    { country: "EU", volume: 3800 },
    { country: "APAC", volume: 2900 },
    { country: "LATAM", volume: 1800 },
    { country: "Other", volume: 1200 },
  ]

  const maxVolume = Math.max(...geoData.map((d) => d.volume))

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Geographic Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {geoData.map((item) => (
            <div key={item.country} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{item.country}</span>
                <span className="text-sm font-semibold text-foreground">${item.volume.toLocaleString()}</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-full rounded-full"
                  style={{ width: `${(item.volume / maxVolume) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
