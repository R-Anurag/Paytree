"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function OndemandPanel() {
  return (
    <Card className="p-6 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <p className="text-xl font-semibold text-foreground">The wait is over…</p>
          <h3 className="text-3xl md:text-4xl font-bold text-pretty">
            Get settlements <span className="text-primary">instantly</span>
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Delayed settlements can cause operational gaps. Instant Settlements enable quick access to cash to
            streamline your business and meet cash requirements—instantly.
          </p>
          <Button size="sm" className="w-fit">
            ⚡ Settle Now
          </Button>
        </div>
        <div className="relative aspect-[4/3] w-full">
          
        </div>
      </div>
    </Card>
  )
}
