"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

const incidents = [
  {
    id: "INC-001",
    title: "Elevated error rate on payment endpoint",
    severity: "high",
    status: "resolved",
    startTime: "Feb 10, 2:30 PM",
    endTime: "Feb 10, 3:15 PM",
    duration: "45 minutes",
    impact: "0.5% of transactions affected",
    rootCause: "Database connection pool exhaustion",
  },
  {
    id: "INC-002",
    title: "Settlement processing delay",
    severity: "medium",
    status: "resolved",
    startTime: "Feb 8, 11:00 AM",
    endTime: "Feb 8, 12:30 PM",
    duration: "1.5 hours",
    impact: "Settlements delayed by 2 hours",
    rootCause: "Queue backlog due to high volume",
  },
  {
    id: "INC-003",
    title: "KYC verification service degradation",
    severity: "medium",
    status: "resolved",
    startTime: "Feb 5, 6:00 PM",
    endTime: "Feb 5, 7:45 PM",
    duration: "1 hour 45 minutes",
    impact: "Verification time increased to 5 minutes",
    rootCause: "Third-party API rate limiting",
  },
]

const severityColors = {
  critical: "bg-red-500/10 text-red-700",
  high: "bg-orange-500/10 text-orange-700",
  medium: "bg-yellow-500/10 text-yellow-700",
  low: "bg-blue-500/10 text-blue-700",
}

const statusIcons = {
  active: <AlertCircle className="h-5 w-5 text-red-600" />,
  resolved: <CheckCircle className="h-5 w-5 text-green-600" />,
  investigating: <Clock className="h-5 w-5 text-yellow-600" />,
}

export function IncidentManagement() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Incident History</CardTitle>
          <CardDescription>Recent incidents and resolutions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {incidents.map((incident) => (
              <div key={incident.id} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    {statusIcons[incident.status]}
                    <div>
                      <p className="font-medium">{incident.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{incident.id}</p>
                    </div>
                  </div>
                  <Badge className={severityColors[incident.severity]}>{incident.severity}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Start Time</p>
                    <p className="font-medium">{incident.startTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Duration</p>
                    <p className="font-medium">{incident.duration}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs mb-1">Impact</p>
                    <p className="font-medium">{incident.impact}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs mb-1">Root Cause</p>
                    <p className="font-medium">{incident.rootCause}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Post-Mortem
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
