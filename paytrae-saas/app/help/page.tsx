"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ArrowLeft, Search, ChevronDown } from "lucide-react"

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const faqs = [
    {
      category: "Getting Started",
      items: [
        {
          q: "How do I create my first link page?",
          a: "After signing up, go to your dashboard and click 'Create New Page'. You can then add links, customize colors, and share your unique URL.",
        },
        {
          q: "Can I use my own domain?",
          a: "Yes! Pro and Enterprise plans support custom domains. Go to Settings > Custom Domain to set it up.",
        },
        {
          q: "How do I add links to my page?",
          a: "In the Link Editor, click 'Add Link', enter the URL and title, and click Save. You can reorder links by dragging them.",
        },
      ],
    },
    {
      category: "Customization",
      items: [
        {
          q: "Can I change the colors of my page?",
          a: "In the editor, you can customize background color, text color, button color, and button style.",
        },
        {
          q: "What fonts are available?",
          a: "We support popular fonts including Inter, Poppins, Playfair Display, and more. Choose from the Font dropdown in settings.",
        },
        {
          q: "Can I add a profile picture?",
          a: "Yes, you can upload a profile picture in your Settings. It will appear at the top of your link page.",
        },
      ],
    },
    {
      category: "Analytics",
      items: [
        {
          q: "How do I track link clicks?",
          a: "All clicks are automatically tracked. Visit Analytics to see real-time data, trends, and per-link performance.",
        },
        {
          q: "Can I export my analytics?",
          a: "Yes, Pro and Enterprise plans can export analytics as CSV. Click the Export button in the Analytics section.",
        },
        {
          q: "How far back does analytics data go?",
          a: "Free plan: 30 days. Pro plan: 90 days. Enterprise plan: Unlimited historical data.",
        },
      ],
    },
    {
      category: "Account & Billing",
      items: [
        {
          q: "How do I cancel my subscription?",
          a: "You can cancel anytime from Settings > Billing. Your access continues until the end of your billing period.",
        },
        {
          q: "Do you offer discounts for annual billing?",
          a: "Yes! Annual plans are 20% cheaper than monthly. Switch to annual billing in your account settings.",
        },
        {
          q: "What happens to my data if I delete my account?",
          a: "Your data is permanently deleted after 30 days. You can recover it within this period by contacting support.",
        },
      ],
    },
  ]

  const filteredFaqs = faqs
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.a.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.items.length > 0)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            paytrae
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-balance">Help & Support</h1>
          <p className="text-xl text-slate-400">Find answers to common questions about paytrae</p>

          {/* Search */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-8">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((category, cidx) => (
              <div key={cidx}>
                <h2 className="text-2xl font-bold mb-4 text-cyan-400">{category.category}</h2>
                <div className="space-y-3">
                  {category.items.map((item, iidx) => (
                    <Card
                      key={iidx}
                      className="bg-slate-800/50 border-slate-700 p-0 overflow-hidden cursor-pointer hover:border-slate-600 transition-colors"
                      onClick={() => setExpandedFaq(expandedFaq === iidx ? null : iidx)}
                    >
                      <div className="flex items-center justify-between p-6">
                        <h3 className="font-semibold text-lg">{item.q}</h3>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 transition-transform ${
                            expandedFaq === iidx ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      {expandedFaq === iidx && (
                        <div className="px-6 pb-6 border-t border-slate-700 text-slate-300">{item.a}</div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400 mb-4">No results found for "{searchQuery}"</p>
              <Button
                onClick={() => setSearchQuery("")}
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800"
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>

        {/* Contact Support */}
        <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20 p-8 mt-16 text-center">
          <h3 className="text-2xl font-bold mb-2">Still need help?</h3>
          <p className="text-slate-400 mb-6">Can't find what you're looking for? Our support team is here to help.</p>
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Contact Support</Button>
        </Card>
      </section>
    </div>
  )
}
