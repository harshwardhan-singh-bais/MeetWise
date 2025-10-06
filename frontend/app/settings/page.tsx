"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Check, X, Video, FileText, Bell, User, Key, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Integration {
  id: string
  name: string
  description: string
  icon: React.ElementType
  connected: boolean
  apiKey?: string
}

export default function SettingsPage() {
  const { toast } = useToast()

  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "notion",
      name: "Notion",
      description: "Publish meeting summaries to your Notion workspace",
      icon: FileText,
      connected: true,
      apiKey: "ntn_••••••••••••••••",
    },
    {
      id: "google-meet",
      name: "Google Meet",
      description: "Record and transcribe Google Meet meetings",
      icon: Video,
      connected: true,
      apiKey: "gm_••••••••••••••••",
    },
    {
      id: "zoom",
      name: "Zoom",
      description: "Record and transcribe Zoom meetings",
      icon: Video,
      connected: false,
    },
    {
      id: "teams",
      name: "Microsoft Teams",
      description: "Record and transcribe Teams meetings",
      icon: Video,
      connected: false,
    },
    {
      id: "webex",
      name: "Cisco Webex",
      description: "Record and transcribe Webex meetings",
      icon: Video,
      connected: false,
    },
  ])

  const [notificationSettings, setNotificationSettings] = useState({
    newSummary: true,
    actionItemDue: true,
    meetingStarted: false,
    weeklyDigest: true,
  })

  const [userSettings, setUserSettings] = useState({
    name: "John Doe",
    email: "john@company.com",
    language: "en",
    timezone: "America/New_York",
  })

  const handleConnect = (id: string) => {
    setIntegrations(
      integrations.map((integration) =>
        integration.id === id ? { ...integration, connected: true, apiKey: `${id}_••••••••••••••••` } : integration,
      ),
    )
    toast({
      title: "Integration connected",
      description: `Successfully connected to ${integrations.find((i) => i.id === id)?.name}`,
    })
  }

  const handleDisconnect = (id: string) => {
    setIntegrations(
      integrations.map((integration) =>
        integration.id === id ? { ...integration, connected: false, apiKey: undefined } : integration,
      ),
    )
    toast({
      title: "Integration disconnected",
      description: `Disconnected from ${integrations.find((i) => i.id === id)?.name}`,
    })
  }

  const handleSaveProfile = () => {
    toast({
      title: "Profile updated",
      description: "Your profile settings have been saved successfully.",
    })
  }

  const handleSaveNotifications = () => {
    toast({
      title: "Notifications updated",
      description: "Your notification preferences have been saved.",
    })
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account and integrations</p>
        </div>

        <Tabs defaultValue="integrations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* Integrations Tab */}
          <TabsContent value="integrations" className="space-y-4">
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Notion Integration
                </CardTitle>
                <CardDescription>Connect your Notion workspace to publish meeting summaries</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Notion</p>
                      <p className="text-sm text-muted-foreground">
                        {integrations.find((i) => i.id === "notion")?.connected ? "Connected" : "Not connected"}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      integrations.find((i) => i.id === "notion")?.connected
                        ? "bg-green-500/10 text-green-500 border-green-500/20"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {integrations.find((i) => i.id === "notion")?.connected ? (
                      <>
                        <Check className="w-3 h-3 mr-1" />
                        Connected
                      </>
                    ) : (
                      <>
                        <X className="w-3 h-3 mr-1" />
                        Disconnected
                      </>
                    )}
                  </Badge>
                </div>

                {integrations.find((i) => i.id === "notion")?.connected && (
                  <div className="space-y-2">
                    <Label htmlFor="notion-key">API Key</Label>
                    <div className="flex gap-2">
                      <Input
                        id="notion-key"
                        type="password"
                        value={integrations.find((i) => i.id === "notion")?.apiKey}
                        readOnly
                        className="bg-secondary border-border font-mono text-sm"
                      />
                      <Button variant="outline" className="border-border bg-transparent">
                        Update
                      </Button>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  {integrations.find((i) => i.id === "notion")?.connected ? (
                    <Button variant="destructive" onClick={() => handleDisconnect("notion")}>
                      Disconnect
                    </Button>
                  ) : (
                    <Button onClick={() => handleConnect("notion")} className="bg-primary hover:bg-primary/90">
                      Connect Notion
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Meeting Platforms
                </CardTitle>
                <CardDescription>Connect your meeting platforms to enable recording and transcription</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {integrations
                  .filter((i) => i.id !== "notion")
                  .map((integration) => (
                    <div
                      key={integration.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border bg-secondary"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <integration.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{integration.name}</p>
                          <p className="text-sm text-muted-foreground">{integration.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={
                            integration.connected
                              ? "bg-green-500/10 text-green-500 border-green-500/20"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          {integration.connected ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Connected
                            </>
                          ) : (
                            <>
                              <X className="w-3 h-3 mr-1" />
                              Disconnected
                            </>
                          )}
                        </Badge>
                        {integration.connected ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDisconnect(integration.id)}
                            className="border-border"
                          >
                            Disconnect
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => handleConnect(integration.id)}
                            className="bg-primary hover:bg-primary/90"
                          >
                            Connect
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your personal information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={userSettings.name}
                    onChange={(e) => setUserSettings({ ...userSettings, name: e.target.value })}
                    className="bg-secondary border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userSettings.email}
                    onChange={(e) => setUserSettings({ ...userSettings, email: e.target.value })}
                    className="bg-secondary border-border"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Input
                      id="language"
                      value={userSettings.language}
                      onChange={(e) => setUserSettings({ ...userSettings, language: e.target.value })}
                      className="bg-secondary border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Input
                      id="timezone"
                      value={userSettings.timezone}
                      onChange={(e) => setUserSettings({ ...userSettings, timezone: e.target.value })}
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" className="border-border bg-transparent">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveProfile} className="bg-primary hover:bg-primary/90">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5" />
                  API Access
                </CardTitle>
                <CardDescription>Manage your API keys for programmatic access</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key</Label>
                  <div className="flex gap-2">
                    <Input
                      id="api-key"
                      type="password"
                      value="sk_live_••••••••••••••••••••••••"
                      readOnly
                      className="bg-secondary border-border font-mono text-sm"
                    />
                    <Button variant="outline" className="border-border bg-transparent">
                      Regenerate
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Keep your API key secure and never share it publicly</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-destructive/50 bg-destructive/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <Trash2 className="w-5 h-5" />
                  Danger Zone
                </CardTitle>
                <CardDescription>Irreversible actions for your account</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="destructive">Delete Account</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-4">
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Choose what notifications you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="new-summary" className="text-base">
                      New Meeting Summaries
                    </Label>
                    <p className="text-sm text-muted-foreground">Get notified when a new meeting summary is ready</p>
                  </div>
                  <Switch
                    id="new-summary"
                    checked={notificationSettings.newSummary}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, newSummary: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="action-due" className="text-base">
                      Action Item Due Dates
                    </Label>
                    <p className="text-sm text-muted-foreground">Reminders when action items are due soon</p>
                  </div>
                  <Switch
                    id="action-due"
                    checked={notificationSettings.actionItemDue}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, actionItemDue: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="meeting-started" className="text-base">
                      Meeting Started
                    </Label>
                    <p className="text-sm text-muted-foreground">Alert when a scheduled meeting begins</p>
                  </div>
                  <Switch
                    id="meeting-started"
                    checked={notificationSettings.meetingStarted}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, meetingStarted: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="weekly-digest" className="text-base">
                      Weekly Digest
                    </Label>
                    <p className="text-sm text-muted-foreground">Summary of your meetings and action items each week</p>
                  </div>
                  <Switch
                    id="weekly-digest"
                    checked={notificationSettings.weeklyDigest}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, weeklyDigest: checked })
                    }
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-border">
                  <Button variant="outline" className="border-border bg-transparent">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveNotifications} className="bg-primary hover:bg-primary/90">
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
