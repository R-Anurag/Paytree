"use client"

import { useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Props = {
  username?: string
  domain?: string
}

export function PaytraeMeLinkCard({ username = "aneeshprabhu", domain = "paytrae.me" }: Props) {
  const link = `https://${domain}/@${username}`

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(link)
    } catch {
      // swallow copy failures silently
    }
  }, [link])

  const handleShare = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "PayTrae.me",
          text: "Pay via my PayTrae.me link",
          url: link,
        })
      } else {
        await navigator.clipboard.writeText(link)
      }
    } catch {
      // user cancelled or share not supported
    }
  }, [link])

  return (
    <Card className="border-muted relative overflow-hidden">
      <CardContent className="p-0">
        <div className="relative p-6 md:p-10">
          {/* subtle decorative background to echo screenshot */}
          <div className="pointer-events-none absolute inset-0 bg-primary/5 [mask-image:radial-gradient(60%_60%_at_80%_20%,black,transparent)]" />

          <div className="relative space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-700 border-emerald-600/20">
                NEW
              </Badge>
              <h2 className="text-xl md:text-2xl font-semibold text-pretty">
                Get paid instantly with your Paytrae.me link
              </h2>
            </div>

            <p className="text-muted-foreground max-w-2xl">
              Share your Paytrae.me link with customers as many times as you need to accept payments
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <Input
                readOnly
                value={`${domain}/@${username}`}
                aria-label="Paytrae.me link"
                className="sm:w-[440px] bg-background"
              />
              <div className="flex gap-3">
                <Button variant="secondary" onClick={handleCopy}>
                  Copy Link
                </Button>
                <Button onClick={handleShare}>Share</Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
