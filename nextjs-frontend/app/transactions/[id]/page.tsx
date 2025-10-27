import { Sidebar } from "@/components/sidebar"
import { TransactionDetails } from "@/components/transaction-details"

export default function Page({ params }: { params: { id: string } }) {
  return (
    <div className="flex">
      <Sidebar active="Transactions" />
      <main className="flex-1 p-6 md:p-8">
        <TransactionDetails id={params.id} />
      </main>
    </div>
  )
}
