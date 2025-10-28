export interface Merchant {
  id: string
  name: string
  email: string
  status: 'active' | 'inactive' | 'suspended'
  kycStatus: 'pending' | 'approved' | 'rejected'
  businessType: string
  registrationDate: string
  volume: string
  monthlyVolume: string
  avgTransactionSize: string
  settlementSchedule: string
  settlementMethod: string
  apiKey: string
  webhookUrl: string
  transactions: Transaction[]
}

export interface Transaction {
  id: string
  amount: string
  status: 'completed' | 'pending' | 'failed'
  date: string
}

export interface MerchantApiResponse {
  success: boolean
  data: Merchant
  message?: string
}

export interface ApiResponse {
  success: boolean
  message: string
}

