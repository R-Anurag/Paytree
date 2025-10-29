import { API_CONFIG } from './config'
import { MerchantApiResponse } from './types'

export async function fetchMerchant(merchantId: string): Promise<MerchantApiResponse> {
  try {
    const response = await fetch(`${API_CONFIG.ADMIN_BASE_URL}/admin/merchants/${merchantId}`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Failed to fetch merchant:', error)
    throw error
  }
}

export async function updateMerchantStatus(merchantId: string, action: 'block' | 'activate', reason?: string) {
  try {
    const response = await fetch(`${API_CONFIG.ADMIN_BASE_URL}/admin/merchants/${merchantId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ action, reason })
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Failed to update merchant status:', error)
    throw error
  }
}

