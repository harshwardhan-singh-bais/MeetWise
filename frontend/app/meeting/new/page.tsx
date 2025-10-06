"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Pause, Play, Square, Mic, Volume2, VolumeX, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface TranscriptLine {
  id: string
  speaker: string
  text: string
  timestamp: string
  isKeyword?: boolean
}

export default function NewMeetingPage() {
  const router = useRouter()
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [duration, setDuration] = useState(0)
  const [transcript, setTranscript] = useState<TranscriptLine[]>([])
  const transcriptEndRef = useRef<HTMLDivElement>(null)

  // Mock transcript generation
  useEffect(() => {
    if (!isRecording || isPaused) return

    const interval = setInterval(() => {
      setDuration((prev) => prev + 1)

      // Simulate new transcript lines
      if (Math.random() > 0.7) {
        const speakers = ["Speaker 1", "Speaker 2", "Speaker 3"]
        const texts = [
          "I think we should focus on the Q4 roadmap first.",
          "That makes sense. What are the key priorities?",
          "We need to prioritize the mobile app redesign.",
          "Let's schedule a follow-up meeting next week.",
          "Can we discuss the budget allocation?",
          "I agree with that approach.",
          "We should also consider the timeline constraints.",
          "The deadline is approaching fast.",
        ]

        const newLine: TranscriptLine = {
          id: Date.now().toString(),
          speaker: speakers[Math.floor(Math.random() * speakers.length)],
          text: texts[Math.floor(Math.random() * texts.length)],
          timestamp: formatDuration(duration),
          isKeyword: Math.random() > 0.8,
        }

        setTranscript((prev) => [...prev, newLine])
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [isRecording, isPaused, duration])

  // Auto-scroll to bottom
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [transcript])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartRecording = () => {
    setIsRecording(true)
    setTranscript([
      {
        id: "1",
        speaker: "System",
        text: "Meeting recording started. Transcription is now active.",
        timestamp: "00:00",
      },
    ])
  }

  const handlePauseResume = () => {
    setIsPaused(!isPaused)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
    // Redirect to summary editor
    setTimeout(() => {
      router.push("/meeting/1/summary")
    }, 1000)
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Live Meeting</h1>
          <p className="text-muted-foreground mt-1">Real-time transcription and recording</p>
        </div>

        {/* Status Card */}
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center",
                    isRecording && !isPaused
                      ? "bg-red-500/20 animate-pulse"
                      : isPaused
                        ? "bg-yellow-500/20"
                        : "bg-muted",
                  )}
                >
                  <Mic
                    className={cn(
                      "w-8 h-8",
                      isRecording && !isPaused
                        ? "text-red-500"
                        : isPaused
                          ? "text-yellow-500"
                          : "text-muted-foreground",
                    )}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-2xl font-bold">{formatDuration(duration)}</h2>
                    {isRecording && (
                      <Badge
                        variant="outline"
                        className={isPaused ? "bg-yellow-500/10 text-yellow-500" : "bg-red-500/10 text-red-500"}
                      >
                        {isPaused ? "Paused" : "Recording"}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {isRecording ? (isPaused ? "Recording paused" : "Recording in progress") : "Ready to start"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isRecording ? (
                  <Button onClick={handleStartRecording} size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                    <Mic className="w-4 h-4" />
                    Start Recording
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={handlePauseResume}
                      variant="outline"
                      size="lg"
                      className="gap-2 border-border bg-transparent"
                    >
                      {isPaused ? (
                        <>
                          <Play className="w-4 h-4" />
                          Resume
                        </>
                      ) : (
                        <>
                          <Pause className="w-4 h-4" />
                          Pause
                        </>
                      )}
                    </Button>
                    <Button onClick={handleStopRecording} variant="destructive" size="lg" className="gap-2">
                      <Square className="w-4 h-4" />
                      Stop & Generate Summary
                    </Button>
                  </>
                )}

                <Button variant="outline" size="icon" onClick={() => setIsMuted(!isMuted)} className="border-border">
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transcript */}
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Live Transcript</h3>
              <Badge variant="outline" className="bg-muted text-muted-foreground">
                {transcript.length} lines
              </Badge>
            </div>

            {!isRecording ? (
              <div className="py-12 text-center">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Start recording to see live transcription</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {transcript.map((line) => (
                  <div
                    key={line.id}
                    className={cn(
                      "p-4 rounded-lg border transition-all",
                      line.isKeyword
                        ? "bg-primary/5 border-primary/20"
                        : line.speaker === "System"
                          ? "bg-muted/50 border-border"
                          : "bg-secondary border-border",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            line.speaker === "System"
                              ? "bg-muted text-muted-foreground"
                              : "bg-primary/10 text-primary border-primary/20",
                          )}
                        >
                          {line.speaker}
                        </Badge>
                        {line.isKeyword && (
                          <Badge
                            variant="outline"
                            className="text-xs bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                          >
                            Keyword
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground font-mono">{line.timestamp}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{line.text}</p>
                  </div>
                ))}
                <div ref={transcriptEndRef} />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info Card */}
        {isRecording && (
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium">AI Processing Active</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Your meeting is being transcribed in real-time. Keywords and important phrases are automatically
                    highlighted.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
