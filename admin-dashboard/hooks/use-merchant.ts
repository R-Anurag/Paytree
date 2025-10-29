import { useState, useEffect, useCallback, useMemo } from 'react'
import { Merchant } from '@/lib/types'
import { fetchMerchant, updateMerchantStatus } from '@/lib/api'

export function useMerchant(merchantId: string) {
  const [merchant, setMerchant] = useState<Merchant | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadMerchant = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetchMerchant(merchantId)
      
      if (response.success) {
        setMerchant(response.data)
      } else {
        setError(response.message || 'Failed to load merchant')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [merchantId])

  useEffect(() => {
    if (merchantId) {
      loadMerchant()
    }
  }, [merchantId])

  const updateStatus = useCallback(async (action: 'block' | 'activate', reason?: string) => {
    try {
      setError(null)
      const response = await updateMerchantStatus(merchantId, action, reason)
      if (response.success) {
        await loadMerchant() // Refresh data
        return response
      }
      throw new Error(response.message)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMsg)
      throw err
    }
  }, [merchantId, loadMerchant])

  const memoizedReturn = useMemo(() => ({
    merchant,
    loading,
    error,
    refetch: loadMerchant,
    updateStatus
  }), [merchant, loading, error, loadMerchant, updateStatus])

  return memoizedReturn
}