import { Merchant } from './types'

export function exportMerchantData(merchant: Merchant, format: 'json' | 'csv' = 'json') {
  const timestamp = new Date().toISOString().split('T')[0]
  const filename = `merchant-${merchant.id}-${timestamp}`

  if (format === 'json') {
    const dataStr = JSON.stringify(merchant, null, 2)
    downloadFile(dataStr, `${filename}.json`, 'application/json')
  } else {
    const csvData = convertToCSV(merchant)
    downloadFile(csvData, `${filename}.csv`, 'text/csv')
  }
}

function convertToCSV(merchant: Merchant): string {
  const headers = ['Field', 'Value']
  const rows = [
    ['ID', merchant.id],
    ['Name', merchant.name],
    ['Email', merchant.email],
    ['Status', merchant.status],
    ['KYC Status', merchant.kycStatus],
    ['Business Type', merchant.businessType],
    ['Registration Date', merchant.registrationDate],
    ['Total Volume', merchant.volume],
    ['Monthly Volume', merchant.monthlyVolume],
    ['Avg Transaction Size', merchant.avgTransactionSize],
    ['Settlement Schedule', merchant.settlementSchedule],
    ['Settlement Method', merchant.settlementMethod]
  ]

  return [headers, ...rows].map(row => row.map(field => `"${field}"`).join(',')).join('\n')
}

function downloadFile(content: string, filename: string, contentType: string) {
  const blob = new Blob([content], { type: contentType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}