"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink, Trash2 } from "lucide-react"

interface LinkCardProps {
  id: string
  title: string
  url: string
  clicks: number
  onCopy: (url: string) => void
  onDelete: (id: string) => void
}

export default function LinkCard({ id, title, url, clicks, onCopy, onDelete }: LinkCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 p-4 flex items-center justify-between">
      <div className="flex-1">
        <h3 className="font-semibold text-white mb-1">{title}</h3>
        <p className="text-sm text-slate-400 truncate">{url}</p>
        <p className="text-xs text-slate-500 mt-2">{clicks} clicks</p>
      </div>
      <div className="flex gap-2 ml-4">
        <Button variant="ghost" size="sm" onClick={() => onCopy(url)} className="text-slate-400 hover:text-white">
          <Copy className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <ExternalLink className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(id)} className="text-slate-400 hover:text-red-400">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}
