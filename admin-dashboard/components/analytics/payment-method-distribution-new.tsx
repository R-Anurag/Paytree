"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { useTransactions } from "@/context/TransactionContext"

interface NetworkData {
  network: string
  count: number
  volume: number
  percentage: number
}

const COLORS = {
  ETH: '#627EEA',
  BSC: '#F3BA2F', 
  TRX: '#FF060A',
  MATIC: '#8247E5',
  Unknown: '#6B7280'
}

export function PaymentMethodDistribution() {
  const { transactions, loading } = useTransactions()

  const data = useMemo(() => {
    if (!transactions.length) return []

    const networkCounts: { [key: string]: { count: number, volume: number } } = {}
    
    transactions.forEach(tx => {
      const network = tx.network || 'Unknown'
      if (!networkCounts[network]) {
        networkCounts[network] = { count: 0, volume: 0 }
      }
      networkCounts[network].count += 1
      networkCounts[network].volume += tx.baseAmount
    })

    const total = Object.values(networkCounts).reduce((sum, item) => sum + item.count, 0)
    
    return Object.entries(networkCounts).map(([network, data]) => ({
      network,
      count: data.count,
      volume: data.volume,
      percentage: total > 0 ? Math.round((data.count / total) * 100) : 0
    }))
  }, [transactions])

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{data.network}</p>
          <p className="text-sm text-muted-foreground">
            {data.count} transactions ({data.percentage}%)
          </p>
          <p className="text-sm text-muted-foreground">
            ${data.volume.toFixed(2)} volume
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-base font-medium">Payment Method Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-80 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : data.length > 0 ? (
          <div className="space-y-4">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="count"
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[entry.network as keyof typeof COLORS] || COLORS.Unknown} 
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="grid grid-cols-2 gap-2">
              {data.map((item) => (
                <div key={item.network} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[item.network as keyof typeof COLORS] || COLORS.Unknown }}
                  />
                  <span className="text-sm text-foreground">{item.network}</span>
                  <span className="text-sm text-muted-foreground ml-auto">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center text-muted-foreground">
            No data available
          </div>
        )}
      </CardContent>
    </Card>
  )
}