import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  merchant: string
  purpose: string
  receipt: string
  currency: string
  amountDisplay: string
}

export function PaymentSummary({ merchant, purpose, receipt, currency, amountDisplay }: Props) {
  return (
    <Card className="bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-balance text-base md:text-lg">
          {"Payment Request from "}
          {merchant}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 text-sm leading-6">
        <div>
          <div className="text-muted-foreground">PAYMENT FOR</div>
          <div className="text-foreground">{purpose}</div>
        </div>

        <div>
          <div className="text-muted-foreground">RECEIPT</div>
          <div className="text-foreground">{receipt}</div>
        </div>

        <div>
          <div className="text-muted-foreground">AMOUNT PAYABLE</div>
          <div className="text-foreground font-medium">
            {currency} {amountDisplay.replace("₹", "").trim()}
          </div>
        </div>

        <hr className="border-border" />

        <p className="text-xs text-muted-foreground">
          For any queries, please contact <span className="text-foreground">{merchant}</span>.{" "}
          <a href="#" className="underline underline-offset-4">
            Merchant’s business policies
          </a>
          .
        </p>
      </CardContent>
    </Card>
  )
}
