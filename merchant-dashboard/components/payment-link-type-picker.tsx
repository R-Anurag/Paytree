"use client"

import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  onOpenChange: (v: boolean) => void
  onSelect: (type: "standard" | "upi") => void
}

function Card({
  title,
  description,
  imageSrc,
  onClick,
  className,
}: {
  title: string
  description: string
  imageSrc: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group w-full rounded-xl border bg-background text-left shadow-sm transition",
        "hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        "border-border overflow-hidden",
        className,
      )}
    >
      <div className="relative h-40 w-full">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 360px"
          priority
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition" />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-foreground">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-6">{description}</p>
      </div>
    </button>
  )
}

export function PaymentLinkTypePicker({ open, onOpenChange, onSelect }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[760px] p-0">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-center text-lg md:text-xl">Pick a Payment Link Type</DialogTitle>
        </DialogHeader>

        <div className="px-6 pb-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card
              title="Standard Payment Link"
              description="Create a classic payment link to collect payment from your customers in all payment methods."
              imageSrc="/images/pl-standard.jpg"
              onClick={() => onSelect("standard")}
            />
            <Card
              title="UPI Payment Link"
              description="Collect UPI payments from your customers using UPI payment links, without knowing their UPI/VPA addresses."
              imageSrc="/images/pl-upi.jpg"
              onClick={() => onSelect("upi")}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default PaymentLinkTypePicker
