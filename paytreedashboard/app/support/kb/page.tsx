"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function KnowledgeBasePage() {
  const articles = [
    { id: 1, title: "Getting Started with Pay Trae", category: "Onboarding", views: 1250 },
    { id: 2, title: "API Integration Guide", category: "Development", views: 890 },
    { id: 3, title: "Settlement Process Explained", category: "Settlements", views: 650 },
    { id: 4, title: "Troubleshooting Common Issues", category: "Support", views: 420 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Knowledge Base</h1>
          <p className="text-muted-foreground mt-1">Find answers and helpful resources</p>
        </div>

        <div className="max-w-md">
          <Input placeholder="Search articles..." className="bg-input border-border text-foreground" />
        </div>

        <div className="space-y-4">
          {articles.map((article) => (
            <Card
              key={article.id}
              className="bg-card border-border cursor-pointer hover:border-primary/50 transition-colors"
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{article.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{article.category}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{article.views.toLocaleString()} views</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
