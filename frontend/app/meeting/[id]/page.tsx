"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import { FileText, CheckSquare, Calendar, Clock, Users, Video, ChevronRight } from "lucide-react"

export default function MeetingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const meetingId = params.id

  // Mock meeting data
  const meeting = {
    id: meetingId,
    title: "Q4 Product Strategy Review",
    date: "2025-01-08",
    time: "14:00",
    duration: "45 min",
    platform: "Google Meet",
    participants: ["Sarah Chen", "Mike Johnson", "Alex Rivera", "Emma Davis"],
    status: "completed",
    hasTranscript: true,
    hasSummary: true,
    actionItemsCount: 5,
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">{meeting.title}</h1>
          <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(meeting.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {meeting.time}
            </div>
            <span>•</span>
            <span>{meeting.duration}</span>
          </div>
        </div>

        {/* Meeting Info */}
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Platform</p>
                <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                  <Video className="w-3 h-3 mr-1" />
                  {meeting.platform}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                  {meeting.status}
                </Badge>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground mb-2">Participants</p>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{meeting.participants.join(", ")}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            className="border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 cursor-pointer group transition-all"
            onClick={() => router.push(`/meeting/${meetingId}/summary`)}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg">View Summary</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                AI-generated meeting summary with key decisions and topics
              </p>
            </CardContent>
          </Card>

          <Card
            className="border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 cursor-pointer group transition-all"
            onClick={() => router.push("/action-items")}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <CheckSquare className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="text-lg">Action Items</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {meeting.actionItemsCount} action items extracted from this meeting
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Transcript Preview */}
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Transcript Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {[
                { speaker: "Sarah Chen", text: "Let's start with the Q4 roadmap discussion.", time: "00:00" },
                { speaker: "Mike Johnson", text: "I've prepared a presentation on our key priorities.", time: "00:15" },
                { speaker: "Alex Rivera", text: "We should focus on the mobile app redesign first.", time: "00:45" },
              ].map((line, i) => (
                <div key={i} className="p-3 rounded-lg bg-secondary border border-border">
                  <div className="flex items-center justify-between mb-1">
                    <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                      {line.speaker}
                    </Badge>
                    <span className="text-xs text-muted-foreground font-mono">{line.time}</span>
                  </div>
                  <p className="text-sm">{line.text}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 border-border bg-transparent">
              View Full Transcript
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
