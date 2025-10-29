"use client"

import { useCallback, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { QRCodeCanvas } from "qrcode.react"

type Props = {
  username?: string
  domain?: string
}

export function PaytreeMeLinkCard({ username = "", domain = "paytree.network" }: Props) {
  const link = `https://${domain}/@${username}`
  const qrRef = useRef<HTMLDivElement>(null)
  const [showQr, setShowQr] = useState(false)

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
          title: "paytree.network",
          text: "Pay via my paytree.network link",
          url: link,
        })
      } else {
        await navigator.clipboard.writeText(link)
      }
    } catch {
      // user cancelled or share not supported
    }
  }, [link])

  const handleShareQr = useCallback(async () => {
    const canvas = qrRef.current?.querySelector("canvas")
    if (!canvas) return
    canvas.toBlob(async (blob) => {
      if (!blob) return
      const file = new File([blob], "paytree-qr.png", { type: "image/png" })
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: "paytree.network QR Code",
            text: "Scan this QR code to pay me",
            files: [file],
          })
        } catch {
          // user cancelled or share not supported
        }
      } else {
        // fallback: download
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "paytree-network-qr.png"
        a.click()
        URL.revokeObjectURL(url)
      }
    })
  }, [])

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
                Get paid instantly with your paytree.network link
              </h2>
            </div>

            <p className="text-muted-foreground max-w-2xl">
              Share your paytree.network link with customers as many times as you need to accept payments
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <Input
                readOnly
                value={username ? `${domain}/@${username}` : "Loading..."}
                aria-label="Paytree.network link"
                className="sm:w-[440px] bg-background"
              />
              <div className="flex gap-3 items-center">
                <Button variant="secondary" onClick={handleCopy} disabled={!username}>
                  Copy Link
                </Button>
                <Button onClick={handleShare} disabled={!username}>Share</Button>
                <Button variant="outline" onClick={() => setShowQr(!showQr)} disabled={!username}>
                  {showQr ? "Hide QR" : "Show QR"}
                </Button>
              </div>
            </div>

            {showQr && (
              <div ref={qrRef} className="mt-4 flex flex-col items-center gap-2">
                <QRCodeCanvas value={link} size={150} bgColor="#fff" fgColor="#000" level="H" />
                <Button onClick={handleShareQr}>Share QR</Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
