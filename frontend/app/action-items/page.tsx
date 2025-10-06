"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Plus, GripVertical, Calendar, User, Trash2, Edit2, Check, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface ActionItem {
  id: string
  title: string
  description: string
  assignee: string
  dueDate: string
  meetingTitle: string
  status: "todo" | "in-progress" | "done"
  priority: "low" | "medium" | "high"
}

export default function ActionItemsPage() {
  const [items, setItems] = useState<ActionItem[]>([
    {
      id: "1",
      title: "Prepare detailed project timeline",
      description: "Create comprehensive timeline with milestones for Q4 mobile app redesign",
      assignee: "Sarah Chen",
      dueDate: "2025-01-12",
      meetingTitle: "Q4 Product Strategy Review",
      status: "todo",
      priority: "high",
    },
    {
      id: "2",
      title: "Review and approve budget proposal",
      description: "Review budget allocation for additional design resources",
      assignee: "Mike Johnson",
      dueDate: "2025-01-10",
      meetingTitle: "Q4 Product Strategy Review",
      status: "todo",
      priority: "high",
    },
    {
      id: "3",
      title: "Schedule design team kickoff",
      description: "Organize kickoff meeting with design team for mobile app project",
      assignee: "Alex Rivera",
      dueDate: "2025-01-15",
      meetingTitle: "Q4 Product Strategy Review",
      status: "in-progress",
      priority: "medium",
    },
    {
      id: "4",
      title: "Create initial wireframes",
      description: "Design initial wireframes for mobile app key screens",
      assignee: "Emma Davis",
      dueDate: "2025-01-18",
      meetingTitle: "Q4 Product Strategy Review",
      status: "in-progress",
      priority: "medium",
    },
    {
      id: "5",
      title: "Submit availability for check-ins",
      description: "Team members to submit their availability for weekly Monday check-ins",
      assignee: "Team",
      dueDate: "2025-01-09",
      meetingTitle: "Q4 Product Strategy Review",
      status: "done",
      priority: "low",
    },
  ])

  const [editingItem, setEditingItem] = useState<ActionItem | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const columns: { id: ActionItem["status"]; title: string; color: string }[] = [
    { id: "todo", title: "To Do", color: "text-blue-500" },
    { id: "in-progress", title: "In Progress", color: "text-yellow-500" },
    { id: "done", title: "Done", color: "text-green-500" },
  ]

  const handleStatusChange = (itemId: string, newStatus: ActionItem["status"]) => {
    setItems(items.map((item) => (item.id === itemId ? { ...item, status: newStatus } : item)))
  }

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter((item) => item.id !== itemId))
  }

  const handleEditItem = (item: ActionItem) => {
    setEditingItem(item)
    setIsDialogOpen(true)
  }

  const handleSaveItem = () => {
    if (editingItem) {
      setItems(items.map((item) => (item.id === editingItem.id ? editingItem : item)))
      setIsDialogOpen(false)
      setEditingItem(null)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "low":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getItemsByStatus = (status: ActionItem["status"]) => {
    return items.filter((item) => item.status === status)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Action Items</h1>
            <p className="text-muted-foreground mt-1">Track and manage tasks from your meetings</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Plus className="w-4 h-4" />
                Add Action Item
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Add Action Item</DialogTitle>
                <DialogDescription>Create a new action item to track</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter task title"
                    value={editingItem?.title || ""}
                    onChange={(e) => setEditingItem(editingItem ? { ...editingItem, title: e.target.value } : null)}
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Enter task description"
                    value={editingItem?.description || ""}
                    onChange={(e) =>
                      setEditingItem(editingItem ? { ...editingItem, description: e.target.value } : null)
                    }
                    className="bg-secondary border-border resize-none"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="assignee">Assignee</Label>
                    <Input
                      id="assignee"
                      placeholder="Enter assignee name"
                      value={editingItem?.assignee || ""}
                      onChange={(e) =>
                        setEditingItem(editingItem ? { ...editingItem, assignee: e.target.value } : null)
                      }
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={editingItem?.dueDate || ""}
                      onChange={(e) => setEditingItem(editingItem ? { ...editingItem, dueDate: e.target.value } : null)}
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="border-border">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveItem} className="bg-primary hover:bg-primary/90">
                    Save
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          {columns.map((column) => {
            const count = getItemsByStatus(column.id).length
            return (
              <Card key={column.id} className="border-border bg-card/50 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{column.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={cn("text-3xl font-bold", column.color)}>{count}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Kanban Board */}
        <div className="grid gap-4 lg:grid-cols-3">
          {columns.map((column) => (
            <div key={column.id} className="space-y-3">
              <div className="flex items-center gap-2">
                <h2 className={cn("text-lg font-semibold", column.color)}>{column.title}</h2>
                <Badge variant="outline" className="bg-muted text-muted-foreground">
                  {getItemsByStatus(column.id).length}
                </Badge>
              </div>

              <div className="space-y-3">
                {getItemsByStatus(column.id).length === 0 ? (
                  <Card className="border-border border-dashed bg-card/30">
                    <CardContent className="py-8 text-center">
                      <p className="text-sm text-muted-foreground">No items</p>
                    </CardContent>
                  </Card>
                ) : (
                  getItemsByStatus(column.id).map((item) => (
                    <Card
                      key={item.id}
                      className="border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all group"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <button className="mt-1 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity">
                            <GripVertical className="w-4 h-4 text-muted-foreground" />
                          </button>

                          <div className="flex-1 space-y-3">
                            <div>
                              <h3 className="font-medium text-sm leading-snug text-pretty mb-2">{item.title}</h3>
                              <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="outline" className={getPriorityColor(item.priority)}>
                                {item.priority}
                              </Badge>
                              <Badge variant="outline" className="bg-muted text-muted-foreground text-xs">
                                {item.meetingTitle}
                              </Badge>
                            </div>

                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {item.assignee}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(item.dueDate).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                })}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 pt-2 border-t border-border">
                              {column.id !== "todo" && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    handleStatusChange(item.id, column.id === "in-progress" ? "todo" : "in-progress")
                                  }
                                  className="h-7 px-2 text-xs"
                                >
                                  <X className="w-3 h-3 mr-1" />
                                  Move Left
                                </Button>
                              )}
                              {column.id !== "done" && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    handleStatusChange(item.id, column.id === "todo" ? "in-progress" : "done")
                                  }
                                  className="h-7 px-2 text-xs"
                                >
                                  <Check className="w-3 h-3 mr-1" />
                                  Move Right
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditItem(item)}
                                className="h-7 px-2 text-xs ml-auto"
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteItem(item.id)}
                                className="h-7 px-2 text-xs text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
