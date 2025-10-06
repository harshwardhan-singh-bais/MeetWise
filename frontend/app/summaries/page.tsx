"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Search, Calendar, Clock, ChevronRight, FileText } from "lucide-react"
import { useState } from "react"

export default function SummariesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const summaries = [
    {
      id: "1",
      title: "Q4 Product Strategy Review",
      date: "2025-01-08",
      time: "14:00",
      duration: "45 min",
      status: "published",
    },
    {
      id: "2",
      title: "Engineering Sprint Planning",
      date: "2025-01-08",
      time: "10:30",
      duration: "60 min",
      status: "published",
    },
    {
      id: "4",
      title: "Weekly Team Sync",
      date: "2025-01-07",
      time: "09:00",
      duration: "30 min",
      status: "published",
    },
  ]

  const filteredSummaries = summaries.filter((summary) =>
    summary.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Meeting Summaries</h1>
          <p className="text-muted-foreground mt-1">View all your AI-generated meeting summaries</p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search summaries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary border-border"
          />
        </div>

        <div className="space-y-3">
          {filteredSummaries.map((summary) => (
            <Card
              key={summary.id}
              className="border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 cursor-pointer group transition-all"
              onClick={() => router.push(`/meeting/${summary.id}/summary`)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors text-pretty">
                          {summary.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(summary.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                          <span>•</span>
                          <Clock className="w-3.5 h-3.5" />
                          {summary.time}
                          <span>•</span>
                          <span>{summary.duration}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                      {summary.status}
                    </Badge>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
