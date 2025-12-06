"use client"

import { useState } from "react"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"

export default function InboxPage() {
  const [selectedMessage, setSelectedMessage] = useState<string>("exam-1")

  const messages = [
    {
      id: "exam-1",
      sender: "Asilbek",
      title: "Exam 1",
      preview: "Your exam is set up on December 20...",
      timestamp: "2 days ago",
      unread: true,
    },
    {
      id: "exam-2",
      sender: "System",
      title: "Challenge Update",
      preview: "New challenge has been posted...",
      timestamp: "1 week ago",
      unread: false,
    },
    {
      id: "course-1",
      sender: "Firuz",
      title: "Course Announcement",
      preview: "New advanced course is now available...",
      timestamp: "2 weeks ago",
      unread: false,
    },
  ]

  const messageContent: Record<string, any> = {
    "exam-1": {
      from: "Asilbek Karimov",
      title: "Exam 1 Schedule",
      content: `Dear Jamshid,

Your exam 1 is set up on December 20 (18:00 UZT)
1. Coding exam (1 hour) - mentor Umidjod

Please make sure you are prepared and have all the necessary tools ready.

Best regards,
RAKUN COMMUNITY Team`,
    },
    "exam-2": {
      from: "System",
      title: "Challenge Update",
      content: `A new challenge has been posted!

Challenge: Express Algorithm
Difficulty: Intermediate
Deadline: December 25

Join the challenge and compete with your peers. Check the Challenge Square for details.

Best regards,
RAKUN COMMUNITY`,
    },
    "course-1": {
      from: "Firuz Juraev",
      title: "Course Announcement",
      content: `Welcome!

We are excited to announce the launch of our new Advanced Web Development course. This course will cover advanced React patterns, backend optimization, and deployment strategies.

Enrollment is now open!

Best regards,
RAKUN COMMUNITY Team`,
    },
  }

  const content = messageContent[selectedMessage]

  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={true} currentUser="Xushnud E" />

      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold">Inbox</h1>
            <p className="text-muted-foreground mt-2">Stay updated with exams, courses, and community news</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 min-h-96">
            {/* Messages List */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                {messages.map((msg, idx) => (
                  <button
                    key={msg.id}
                    onClick={() => setSelectedMessage(msg.id)}
                    className={`w-full p-4 text-left border-b border-border transition-all duration-200 hover:bg-muted/50 ${
                      selectedMessage === msg.id ? "bg-accent/10 border-l-4 border-l-accent" : ""
                    } ${idx === messages.length - 1 ? "border-b-0" : ""}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground flex items-center gap-2">
                          {msg.sender}
                          {msg.unread && <span className="w-2 h-2 rounded-full bg-accent" />}
                        </div>
                        <div className="text-sm font-medium text-foreground/80 mt-0.5 truncate">{msg.title}</div>
                        <div className="text-xs text-muted-foreground mt-2 line-clamp-2">{msg.preview}</div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground mt-3">{msg.timestamp}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Message Content */}
            <div className="lg:col-span-2">
              {content && (
                <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                  <div className="border-b border-border pb-6">
                    <p className="text-sm text-muted-foreground mb-2">From: {content.from}</p>
                    <h2 className="text-3xl font-bold text-foreground">{content.title}</h2>
                  </div>
                  <div className="text-foreground/90 leading-relaxed whitespace-pre-wrap font-serif text-base">
                    {content.content}
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold">
                      Mark as Read
                    </Button>
                    <Button variant="outline" className="rounded-lg bg-transparent">
                      Archive
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
