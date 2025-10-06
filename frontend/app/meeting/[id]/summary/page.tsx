"use client"

import type React from "react"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  FileText,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Target,
  Save,
  Send,
  Edit2,
  Eye,
  Sparkles,
  Calendar,
  Clock,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SummarySection {
  id: string
  title: string
  content: string
  icon: React.ElementType
  color: string
}

export default function SummaryEditorPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const meetingId = params.id

  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)

  const [sections, setSections] = useState<SummarySection[]>([
    {
      id: "overview",
      title: "Meeting Overview",
      content:
        "The Q4 Product Strategy Review meeting focused on defining key priorities for the upcoming quarter. The team discussed the mobile app redesign, budget allocation, and timeline constraints. All stakeholders agreed on the importance of meeting the Q4 deadline while maintaining quality standards.",
      icon: FileText,
      color: "text-blue-500",
    },
    {
      id: "decisions",
      title: "Key Decisions",
      content:
        "1. Mobile app redesign will be the top priority for Q4\n2. Budget allocation approved for additional design resources\n3. Weekly check-ins scheduled every Monday at 10 AM\n4. Design review meeting set for next Friday\n5. Timeline extended by 2 weeks to ensure quality",
      icon: CheckCircle,
      color: "text-green-500",
    },
    {
      id: "action-items",
      title: "Action Items",
      content:
        "• Sarah Chen: Prepare detailed project timeline by Friday\n• Mike Johnson: Review and approve budget proposal\n• Alex Rivera: Schedule design team kickoff meeting\n• Emma Davis: Create initial wireframes for mobile app\n• Team: Submit availability for weekly check-ins",
      icon: Target,
      color: "text-orange-500",
    },
    {
      id: "topics",
      title: "Key Topics Discussed",
      content:
        "• Q4 Roadmap and Priorities\n• Mobile App Redesign Scope\n• Budget and Resource Allocation\n• Timeline and Milestones\n• Team Capacity and Availability\n• Design System Updates\n• User Research Findings",
      icon: Lightbulb,
      color: "text-yellow-500",
    },
    {
      id: "concerns",
      title: "Concerns & Risks",
      content:
        "• Tight timeline may impact quality if not managed carefully\n• Need to ensure design resources are available when needed\n• Potential conflicts with other ongoing projects\n• User research data needs to be validated before proceeding",
      icon: AlertCircle,
      color: "text-red-500",
    },
  ])

  const handleSectionEdit = (id: string, newContent: string) => {
    setSections(sections.map((section) => (section.id === id ? { ...section, content: newContent } : section)))
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Mock API call
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Summary saved",
        description: "Your changes have been saved successfully.",
      })
    }, 1000)
  }

  const handlePublish = async () => {
    setIsPublishing(true)
    // Mock API call
    setTimeout(() => {
      setIsPublishing(false)
      toast({
        title: "Published to Notion",
        description: "Meeting summary has been published to your Notion workspace.",
      })
      router.push("/dashboard")
    }, 1500)
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold text-balance">Meeting Summary</h1>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Generated
              </Badge>
            </div>
            <p className="text-muted-foreground">Q4 Product Strategy Review</p>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Jan 8, 2025
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                14:00
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setIsEditing(!isEditing)}
              className="gap-2 border-border bg-transparent"
            >
              {isEditing ? (
                <>
                  <Eye className="w-4 h-4" />
                  Preview
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  Edit
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleSave}
              disabled={isSaving}
              className="gap-2 border-border bg-transparent"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Saving..." : "Save Draft"}
            </Button>
            <Button onClick={handlePublish} disabled={isPublishing} className="bg-primary hover:bg-primary/90 gap-2">
              <Send className="w-4 h-4" />
              {isPublishing ? "Publishing..." : "Publish to Notion"}
            </Button>
          </div>
        </div>

        {/* AI Info Banner */}
        <Card className="border-primary/20 bg-primary/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium">AI-Generated Summary</p>
                <p className="text-xs text-muted-foreground mt-1">
                  This summary was automatically generated from your meeting transcript. You can edit any section before
                  publishing to Notion.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <Card key={section.id} className="border-border bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-${section.color}/10 flex items-center justify-center`}>
                    <section.icon className={`w-5 h-5 ${section.color}`} />
                  </div>
                  <span className="text-lg">{section.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    value={section.content}
                    onChange={(e) => handleSectionEdit(section.id, e.target.value)}
                    className="min-h-[150px] bg-secondary border-border font-sans resize-none"
                    placeholder={`Enter ${section.title.toLowerCase()}...`}
                  />
                ) : (
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">{section.content}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Participants */}
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Meeting Participants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {["Sarah Chen", "Mike Johnson", "Alex Rivera", "Emma Davis"].map((participant) => (
                <Badge key={participant} variant="outline" className="bg-muted text-muted-foreground">
                  {participant}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => router.push("/dashboard")} className="border-border">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            variant="outline"
            className="gap-2 border-border bg-transparent"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save Draft"}
          </Button>
          <Button onClick={handlePublish} disabled={isPublishing} className="bg-primary hover:bg-primary/90 gap-2">
            <Send className="w-4 h-4" />
            {isPublishing ? "Publishing..." : "Publish to Notion"}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
