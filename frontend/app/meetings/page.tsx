"use client"

import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function MeetingsPage() {
  const router = useRouter()

  // Redirect to dashboard since meetings are shown there
  if (typeof window !== "undefined") {
    router.push("/dashboard")
  }

  return (
    <DashboardLayout>
      <div className="min-h-[400px] flex items-center justify-center">
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </DashboardLayout>
  )
}
