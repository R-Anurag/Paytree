"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CreditCard, Trash2, Plus } from "lucide-react"

interface PaymentMethod {
  id: string
  cardNumber: string
  cardHolder: string
  expiryDate: string
  isDefault: boolean
}

export function PaymentMethodCard() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      cardNumber: "4242",
      cardHolder: "John Doe",
      expiryDate: "12/25",
      isDefault: true,
    },
  ])

  const [isAddingCard, setIsAddingCard] = useState(false)
  const [newCard, setNewCard] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
  })

  const handleAddCard = () => {
    if (newCard.cardNumber && newCard.cardHolder && newCard.expiryDate) {
      const card: PaymentMethod = {
        id: Date.now().toString(),
        cardNumber: newCard.cardNumber.slice(-4),
        cardHolder: newCard.cardHolder,
        expiryDate: newCard.expiryDate,
        isDefault: paymentMethods.length === 0,
      }
      setPaymentMethods([...paymentMethods, card])
      setNewCard({ cardNumber: "", cardHolder: "", expiryDate: "" })
      setIsAddingCard(false)
    }
  }

  const handleRemoveCard = (id: string) => {
    setPaymentMethods(paymentMethods.filter((card) => card.id !== id))
  }

  const handleSetDefault = (id: string) => {
    setPaymentMethods(
      paymentMethods.map((card) => ({
        ...card,
        isDefault: card.id === id,
      })),
    )
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700 p-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-cyan-400" />
              Payment Methods
            </h2>
            <p className="text-slate-400 text-sm mt-1">Manage your payment methods for subscriptions</p>
          </div>
          <Button onClick={() => setIsAddingCard(!isAddingCard)} className="bg-cyan-500 hover:bg-cyan-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Card
          </Button>
        </div>

        {/* Add New Card Form */}
        {isAddingCard && (
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700 space-y-4">
            <h3 className="font-semibold text-white">Add New Card</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Card Number</label>
                <Input
                  placeholder="4242 4242 4242 4242"
                  value={newCard.cardNumber}
                  onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Cardholder Name</label>
                <Input
                  placeholder="John Doe"
                  value={newCard.cardHolder}
                  onChange={(e) => setNewCard({ ...newCard, cardHolder: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Expiry Date</label>
                <Input
                  placeholder="MM/YY"
                  value={newCard.expiryDate}
                  onChange={(e) => setNewCard({ ...newCard, expiryDate: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button onClick={handleAddCard} className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white">
                  Add Card
                </Button>
                <Button
                  onClick={() => setIsAddingCard(false)}
                  variant="outline"
                  className="flex-1 border-slate-600 text-white hover:bg-slate-800"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods List */}
        <div className="space-y-3">
          {paymentMethods.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p>No payment methods added yet</p>
            </div>
          ) : (
            paymentMethods.map((card) => (
              <div
                key={card.id}
                className={`bg-slate-900/50 rounded-lg p-4 border flex items-center justify-between ${
                  card.isDefault ? "border-cyan-500/50 bg-cyan-500/5" : "border-slate-700"
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <CreditCard className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="font-semibold text-white">•••• {card.cardNumber}</p>
                    <p className="text-sm text-slate-400">{card.cardHolder}</p>
                    <p className="text-xs text-slate-500">Expires {card.expiryDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {!card.isDefault && (
                    <Button
                      onClick={() => handleSetDefault(card.id)}
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-slate-300 hover:bg-slate-800"
                    >
                      Set Default
                    </Button>
                  )}
                  {card.isDefault && (
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full">Default</span>
                  )}
                  <Button
                    onClick={() => handleRemoveCard(card.id)}
                    size="sm"
                    variant="outline"
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Card>
  )
}
