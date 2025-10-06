"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Video, Users, Calendar, Clock, ChevronRight } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useRouter } from "next/navigation"

// Mock data for meetings
const mockMeetings = [
  {
    id: "1",
    title: "Q4 Product Strategy Review",
    date: "2025-01-08",
    time: "14:00",
    duration: "45 min",
    platform: "Google Meet",
    participants: ["Sarah Chen", "Mike Johnson", "Alex Rivera", "Emma Davis"],
    status: "completed",
    hasTranscript: true,
    hasSummary: true,
  },
  {
    id: "2",
    title: "Engineering Sprint Planning",
    date: "2025-01-08",
    time: "10:30",
    duration: "60 min",
    platform: "Zoom",
    participants: ["John Smith", "Lisa Park", "David Kim"],
    status: "completed",
    hasTranscript: true,
    hasSummary: true,
  },
  {
    id: "3",
    title: "Client Onboarding - Acme Corp",
    date: "2025-01-07",
    time: "15:00",
    duration: "30 min",
    platform: "Microsoft Teams",
    participants: ["Rachel Green", "Tom Wilson", "Client Team"],
    status: "completed",
    hasTranscript: true,
    hasSummary: false,
  },
  {
    id: "4",
    title: "Weekly Team Sync",
    date: "2025-01-07",
    time: "09:00",
    duration: "30 min",
    platform: "Google Meet",
    participants: ["Team Members"],
    status: "completed",
    hasTranscript: true,
    hasSummary: true,
  },
  {
    id: "5",
    title: "Design Review - Mobile App",
    date: "2025-01-06",
    time: "16:00",
    duration: "45 min",
    platform: "Zoom",
    participants: ["Design Team", "Product Team"],
    status: "processing",
    hasTranscript: true,
    hasSummary: false,
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [meetings] = useState(mockMeetings)

  const filteredMeetings = meetings.filter(
    (meeting) =>
      meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.participants.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "processing":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "live":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "Google Meet":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "Zoom":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20"
      case "Microsoft Teams":
        return "bg-indigo-500/10 text-indigo-500 border-indigo-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Meeting Dashboard</h1>
            <p className="text-muted-foreground mt-1">View and manage your meeting recordings and summaries</p>
          </div>
          <Button
            onClick={() => router.push("/meeting/new")}
            className="bg-primary hover:bg-primary/90 gap-2"
            size="lg"
          >
            <Plus className="w-4 h-4" />
            Start New Meeting
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Meetings</CardTitle>
              <Video className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{meetings.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Duration</CardTitle>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3.5 hrs</div>
              <p className="text-xs text-muted-foreground mt-1">This week</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Participants</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground mt-1">Unique attendees</p>
            </CardContent>
          </Card>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search meetings by title, platform, or participants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary border-border"
          />
        </div>

        {/* Meetings List */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Recent Meetings</h2>
          {filteredMeetings.length === 0 ? (
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="py-12 text-center">
                <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No meetings found</p>
              </CardContent>
            </Card>
          ) : (
            filteredMeetings.map((meeting) => (
              <Card
                key={meeting.id}
                className="border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 cursor-pointer group transition-all"
                onClick={() => router.push(`/meeting/${meeting.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors text-pretty">
                            {meeting.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {new Date(meeting.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {meeting.time}
                            </div>
                            <span>•</span>
                            <span>{meeting.duration}</span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className={getPlatformColor(meeting.platform)}>
                          {meeting.platform}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(meeting.status)}>
                          {meeting.status}
                        </Badge>
                        {meeting.hasTranscript && (
                          <Badge variant="outline" className="bg-muted text-muted-foreground">
                            Transcript
                          </Badge>
                        )}
                        {meeting.hasSummary && (
                          <Badge variant="outline" className="bg-muted text-muted-foreground">
                            Summary
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-3.5 h-3.5" />
                        <span>{meeting.participants.slice(0, 3).join(", ")}</span>
                        {meeting.participants.length > 3 && <span>+{meeting.participants.length - 3} more</span>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
