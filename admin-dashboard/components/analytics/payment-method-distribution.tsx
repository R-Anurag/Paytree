"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { API_CONFIG } from "@/lib/config"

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
  const [data, setData] = useState<NetworkData[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_CONFIG.ADMIN_BASE_URL}/admin/analytics/transactions?period=7d`)
      const result = await response.json()
      
      if (result.success) {
        const networkData = result.data.networkDistribution
        const total = networkData.reduce((sum: number, item: NetworkData) => sum + item.count, 0)
        
        const dataWithPercentage = networkData.map((item: NetworkData) => ({
          ...item,
          percentage: total > 0 ? Math.round((item.count / total) * 100) : 0
        }))
        
        setData(dataWithPercentage)
      }
    } catch (error) {
      console.error("PaymentMethodDistribution Error:", {
        url: `${API_CONFIG.ADMIN_BASE_URL}/admin/analytics/transactions?period=7d`,
        error: error.message,
        type: error.name
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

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