"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, ChevronRight } from "lucide-react"
import { useState } from "react"

const articles = [
  {
    id: 1,
    title: "Getting Started with API Integration",
    category: "API",
    views: 1240,
    helpful: 94,
  },
  {
    id: 2,
    title: "Settlement Process Explained",
    category: "Settlements",
    views: 856,
    helpful: 89,
  },
  {
    id: 3,
    title: "Webhook Configuration Guide",
    category: "Integration",
    views: 623,
    helpful: 92,
  },
  {
    id: 4,
    title: "Refund Management Best Practices",
    category: "Refunds",
    views: 445,
    helpful: 87,
  },
  {
    id: 5,
    title: "KYC Document Requirements",
    category: "Compliance",
    views: 1089,
    helpful: 91,
  },
  {
    id: 6,
    title: "Troubleshooting Payment Failures",
    category: "Troubleshooting",
    views: 2341,
    helpful: 88,
  },
]

export function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Base</CardTitle>
          <CardDescription>Self-service documentation and FAQs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            {filtered.map((article) => (
              <button
                key={article.id}
                className="w-full text-left p-4 rounded-lg border border-border hover:bg-muted transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="secondary">{article.category}</Badge>
                    </div>
                    <p className="font-medium text-foreground">{article.title}</p>
                    <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                      <span>{article.views} views</span>
                      <span>{article.helpful}% helpful</span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
