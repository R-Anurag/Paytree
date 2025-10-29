"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Save } from "lucide-react"

interface FeeStructure {
  crypto: string
  platformFee: string
  fixedFee: string
  minFee: string
  maxFee: string
}

const initialFees: FeeStructure[] = [
  { crypto: "BTC", platformFee: "0.5%", fixedFee: "$0.50", minFee: "$1.00", maxFee: "$500.00" },
  { crypto: "ETH", platformFee: "0.75%", fixedFee: "$0.25", minFee: "$0.50", maxFee: "$300.00" },
  { crypto: "USDT", platformFee: "0.25%", fixedFee: "$0.10", minFee: "$0.25", maxFee: "$100.00" },
  { crypto: "USDC", platformFee: "0.25%", fixedFee: "$0.10", minFee: "$0.25", maxFee: "$100.00" },
]

export function FeeManagement() {
  const [fees, setFees] = useState(initialFees)

  const updateFee = (index: number, field: keyof FeeStructure, value: string) => {
    const newFees = [...fees]
    newFees[index] = { ...newFees[index], [field]: value }
    setFees(newFees)
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Global Fee Structure</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Crypto</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Platform Fee %</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Fixed Fee</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Min Fee</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Max Fee</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee, index) => (
                  <tr key={fee.crypto} className="border-b border-border/50">
                    <td className="py-3 px-4 font-medium text-foreground">{fee.crypto}</td>
                    <td className="py-3 px-4">
                      <Input
                        value={fee.platformFee}
                        onChange={(e) => updateFee(index, "platformFee", e.target.value)}
                        className="w-24"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <Input
                        value={fee.fixedFee}
                        onChange={(e) => updateFee(index, "fixedFee", e.target.value)}
                        className="w-24"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <Input
                        value={fee.minFee}
                        onChange={(e) => updateFee(index, "minFee", e.target.value)}
                        className="w-24"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <Input
                        value={fee.maxFee}
                        onChange={(e) => updateFee(index, "maxFee", e.target.value)}
                        className="w-24"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Button className="mt-6 gap-2">
            <Save className="w-4 h-4" />
            Save Fee Structure
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
