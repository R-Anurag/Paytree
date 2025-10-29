"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { API_CONFIG } from "@/lib/config"

interface Transaction {
  _id: string
  paymentId: string
  baseAmount: number
  network: string
  status: string
  createdAt: string
  merchant: {
    name: string
    merchantId: string
  }
}

interface TransactionContextType {
  transactions: Transaction[]
  loading: boolean
  refreshTransactions: () => void
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined)

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_CONFIG.ADMIN_BASE_URL}/admin/transactions?limit=1000`)
      const data = await response.json()
      
      if (data.success) {
        setTransactions(data.data)
      }
    } catch (error) {
      console.error("Error fetching transactions:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [])

  return (
    <TransactionContext.Provider value={{
      transactions,
      loading,
      refreshTransactions: fetchTransactions
    }}>
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactions() {
  const context = useContext(TransactionContext)
  if (!context) {
    throw new Error("useTransactions must be used within TransactionProvider")
  }
  return context
}