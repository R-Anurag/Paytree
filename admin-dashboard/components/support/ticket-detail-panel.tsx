"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

export function TicketDetailPanel({ ticket }) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{ticket.subject}</CardTitle>
              <CardDescription className="mt-2">{ticket.id}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Merchant</p>
              <p className="font-medium">{ticket.merchant}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Priority</p>
              <Badge className="w-fit">{ticket.priority}</Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <Badge variant="outline">{ticket.status}</Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Response Time</p>
              <p className="font-medium">{ticket.responseTime}</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-xs text-muted-foreground mb-3">SLA Information</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Response SLA</span>
                <span className="font-medium">2h / 4h</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: "50%" }}></div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Resolution SLA</span>
                <span className="font-medium">8h / 24h</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "33%" }}></div>
              </div>
            </div>
          </div>

          <div className="border-t pt-4 space-y-3">
            <p className="text-xs text-muted-foreground">Recent Messages</p>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-xs font-medium mb-1">Support Agent</p>
                <p className="text-sm">
                  We're investigating the API integration issue. Can you provide the error logs?
                </p>
                <p className="text-xs text-muted-foreground mt-2">2 hours ago</p>
              </div>
              <div className="bg-accent p-3 rounded-lg">
                <p className="text-xs font-medium mb-1">Merchant</p>
                <p className="text-sm">Error 500 when calling the payment endpoint. Started this morning.</p>
                <p className="text-xs text-muted-foreground mt-2">3 hours ago</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4 space-y-2">
            <Textarea placeholder="Type your response..." className="min-h-20" />
            <Button className="w-full gap-2">
              <Send className="h-4 w-4" />
              Send Reply
            </Button>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 bg-transparent">
              Assign
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Resolve
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
