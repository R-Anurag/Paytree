"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useTransactions } from "@/context/TransactionContext"

interface VolumeData {
  date: string
  volume: number
  transactions: number
}

export function TransactionVolumeChart() {
  const [period, setPeriod] = useState("7d")
  const { transactions, loading } = useTransactions()

  const data = useMemo(() => {
    if (!transactions.length) return []

    const now = new Date()
    let timeRange = 7 * 24 * 60 * 60 * 1000 // 7 days
    if (period === '24h') timeRange = 24 * 60 * 60 * 1000 // 24 hours
    if (period === '30d') timeRange = 30 * 24 * 60 * 60 * 1000 // 30 days

    const startDate = new Date(now.getTime() - timeRange)
    
    const filteredTransactions = transactions.filter(tx => 
      new Date(tx.createdAt) >= startDate
    )

    if (period === '24h') {
      // For 24h view: show cumulative transactions from start of today
      const today = new Date()
      today.setHours(0, 0, 0, 0) // Start of today
      
      const todayTransactions = transactions.filter(tx => 
        new Date(tx.createdAt) >= today
      ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      
      const hourlyData: { [key: string]: { volume: number, count: number } } = {}
      let cumulativeCount = 0
      let cumulativeVolume = 0
      
      // Initialize all hours from 0 to current hour
      const currentHour = now.getHours()
      for (let hour = 0; hour <= currentHour; hour++) {
        const hourKey = String(hour).padStart(2, '0') + ':00'
        hourlyData[hourKey] = { volume: 0, count: 0 }
      }
      
      // Process transactions and calculate cumulative values
      todayTransactions.forEach(tx => {
        const txDate = new Date(tx.createdAt)
        const hour = txDate.getHours()
        const hourKey = String(hour).padStart(2, '0') + ':00'
        
        cumulativeCount += 1
        cumulativeVolume += tx.baseAmount
        
        // Update this hour and all subsequent hours with cumulative values
        for (let h = hour; h <= currentHour; h++) {
          const hKey = String(h).padStart(2, '0') + ':00'
          hourlyData[hKey] = { volume: cumulativeVolume, count: cumulativeCount }
        }
      })
      
      return Object.entries(hourlyData)
        .map(([hour, data]) => ({
          date: hour,
          volume: data.volume,
          transactions: data.count
        }))
        .sort((a, b) => a.date.localeCompare(b.date))
    } else {
      // For 7d and 30d: group by day (existing logic)
      const grouped: { [key: string]: { volume: number, count: number } } = {}
      
      filteredTransactions.forEach(tx => {
        const txDate = new Date(tx.createdAt)
        const key = `${txDate.getFullYear()}-${String(txDate.getMonth() + 1).padStart(2, '0')}-${String(txDate.getDate()).padStart(2, '0')}`
        
        if (!grouped[key]) {
          grouped[key] = { volume: 0, count: 0 }
        }
        grouped[key].volume += tx.baseAmount
        grouped[key].count += 1
      })

      return Object.entries(grouped)
        .map(([key, data]) => ({
          date: key,
          volume: data.volume,
          transactions: data.count
        }))
        .sort((a, b) => a.date.localeCompare(b.date))
    }
  }, [transactions, period])

  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">
          Transaction Volume {period === '24h' ? '(Cumulative Today)' : ''}
        </CardTitle>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-24">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="24h">24h</SelectItem>
            <SelectItem value="7d">7d</SelectItem>
            <SelectItem value="30d">30d</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-80 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : data.length === 0 ? (
          <div className="h-80 flex items-center justify-center text-muted-foreground">
            No transaction data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                formatter={(value, name) => [
                  name === 'Volume ($)' ? `$${Number(value).toLocaleString()}` : Number(value).toLocaleString(),
                  name
                ]}
                labelFormatter={(label) => period === '24h' ? `Time: ${label}` : `Date: ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="volume" 
                stroke="var(--color-chart-1)" 
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Volume ($)"
              />
              <Line 
                type="monotone" 
                dataKey="transactions" 
                stroke="var(--color-chart-2)" 
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Transactions"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}