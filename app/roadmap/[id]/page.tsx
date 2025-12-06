import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function RoadmapPage({ params }: { params: { id: string } }) {
  const roadmapData: Record<string, any> = {
    "1": {
      name: "Basic Programming I",
      phase: "Roadmap I",
      topic: "Express Algorithm",
      description: "Master fundamental programming concepts with hands-on algorithm challenges",
      tasks: [
        "Complete Express Algorithm from 42.uz",
        "Practice coding on Leetcode",
        "Get project from Mentor",
        "Do solo mini project",
      ],
      exam: [
        { task: "Express Algorithm - technical interview", points: 25 },
        { task: "Live coding - 4 tasks", points: 40 },
        { task: "Feedback from Mentor for assigned project", points: 20 },
        { task: "Solo project presentation", points: 15 },
      ],
    },
    "2": {
      name: "Basic Programming I",
      phase: "Roadmap II",
      topic: "Telegram Bot",
      description: "Build real-world applications with Telegram Bot development",
      tasks: [
        'Complete "Mukammal Telegram Bot" by Mohirdev',
        "Practice coding on Leetcode",
        "Get project from Mentor",
        "Do solo mini project",
      ],
      exam: [
        { task: "Mukammal Telegram Bot - technical interview", points: 25 },
        { task: "Live coding - 4 tasks", points: 40 },
        { task: "Feedback from Mentor for assigned project", points: 20 },
        { task: "Solo project presentation", points: 15 },
      ],
    },
    "3": {
      name: "Basic Programming I",
      phase: "Roadmap III",
      topic: "Express Backend",
      description: "Learn backend development with Express.js and database fundamentals",
      tasks: [
        'Complete "Express Backend" by 42.uz',
        "Practice coding on Leetcode",
        "Practice writing API and working with database (SQLite)",
      ],
      exam: [
        { task: "Express Backend - technical interview", points: 30 },
        { task: "Live coding - 4 tasks", points: 40 },
        { task: "Backend Coding - 3 task", points: 30 },
      ],
    },
  }

  const roadmap = roadmapData[params.id] || roadmapData["1"]
  const totalPoints = roadmap.exam.reduce((sum: number, item: any) => sum + item.points, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={true} currentUser="Xushnud E" />

      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <Link href="/courses" className="text-accent hover:text-accent/80 font-semibold transition-colors">
              ← Back to Courses
            </Link>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold px-3 py-1 rounded-full bg-accent/10 text-accent">
                  {roadmap.phase}
                </span>
              </div>
              <h1 className="text-5xl font-bold text-foreground">{roadmap.name}</h1>
              <p className="text-xl text-muted-foreground">{roadmap.description}</p>
            </div>
            <div className="flex gap-3">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold">
                Exam Sample
              </Button>
              <Button variant="outline" className="rounded-lg bg-transparent">
                View Resources
              </Button>
            </div>
          </div>

          {/* Tasks Section */}
          <section className="space-y-6 bg-card border border-border rounded-xl p-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span>📋</span> Learning Tasks
            </h2>
            <div className="space-y-4">
              {roadmap.tasks.map((task: string, idx: number) => (
                <div key={idx} className="flex gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <span className="font-bold text-accent text-lg w-6 flex-shrink-0">{idx + 1}.</span>
                  <p className="text-foreground/90 leading-relaxed">{task}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Exam Section */}
          <section className="space-y-6 bg-card border border-accent/30 rounded-xl p-8 bg-gradient-to-br from-card to-accent/5">
            <div className="flex items-start justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span>🎯</span> Exam Evaluation
              </h2>
              <span className="text-sm font-semibold px-3 py-2 rounded-lg bg-accent text-accent-foreground">
                Total: {totalPoints} pts
              </span>
            </div>
            <div className="space-y-3">
              {roadmap.exam.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-lg bg-background border border-border hover:border-accent transition-colors"
                >
                  <div className="flex gap-4 flex-1">
                    <span className="font-bold text-accent w-6 flex-shrink-0">{idx + 1}.</span>
                    <p className="text-foreground/90">{item.task}</p>
                  </div>
                  <span className="font-bold text-accent text-lg px-3 py-1 rounded-full bg-accent/10 whitespace-nowrap ml-4">
                    {item.points} pts
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
