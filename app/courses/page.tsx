import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Course {
  id: number
  name: string
  description: string
  enrollmentStatus: "enrolled" | "not-enrolled"
  progress?: string
  roadmaps: {
    id: number
    name: string
    topic: string
  }[]
}

export default function ChallengePage() {
  const courses: Course[] = [
    {
      id: 1,
      name: "Basic Programming I",
      description: "Master fundamental programming concepts and build a strong foundation",
      enrollmentStatus: "enrolled",
      progress: "2/3",
      roadmaps: [
        { id: 1, name: "Roadmap I", topic: "Express Algorithm" },
        { id: 2, name: "Roadmap II", topic: "Telegram Bot" },
        { id: 3, name: "Roadmap III", topic: "Express Backend" },
      ],
    },
    {
      id: 2,
      name: "Web Development I",
      description: "Build interactive web applications with modern technologies",
      enrollmentStatus: "not-enrolled",
      progress: "0/3",
      roadmaps: [
        { id: 4, name: "Roadmap I", topic: "HTML & CSS Fundamentals" },
        { id: 5, name: "Roadmap II", topic: "JavaScript Essentials" },
        { id: 6, name: "Roadmap III", topic: "React Framework" },
      ],
    },
    {
      id: 3,
      name: "Advanced Backend",
      description: "Build scalable backend systems and master advanced architecture patterns",
      enrollmentStatus: "not-enrolled",
      progress: "0/2",
      roadmaps: [
        { id: 7, name: "Roadmap I", topic: "Database Design" },
        { id: 8, name: "Roadmap II", topic: "API Architecture" },
      ],
    },
  ]

  const enrolledCourses = courses.filter((c) => c.enrollmentStatus === "enrolled")
  const availableCourses = courses.filter((c) => c.enrollmentStatus === "not-enrolled")

  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={true} currentUser="Xushnud E" />

      <main className="px-6 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="space-y-3 mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground">Challenge Square</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Track your learning progress across multiple courses. Enroll in structured programs, complete roadmaps,
              and take exams to advance your skills.
            </p>
          </div>

          {/* Enrolled Courses Section */}
          {enrolledCourses.length > 0 && (
            <section className="mb-16 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Your Active Courses</h2>
                <p className="text-sm text-muted-foreground">Continue learning where you left off</p>
              </div>

              {enrolledCourses.map((course) => (
                <div
                  key={course.id}
                  className="border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200 bg-card"
                >
                  {/* Course Header */}
                  <div className="p-6 lg:p-8 border-b border-border/50">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                      <div className="space-y-3 flex-1">
                        <h3 className="text-2xl font-bold text-foreground">{course.name}</h3>
                        <p className="text-muted-foreground text-base">{course.description}</p>
                        <div className="flex items-center gap-3 pt-2">
                          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                            In Progress
                          </span>
                          <span className="text-sm font-medium text-foreground">
                            Progress: <span className="text-accent font-bold">{course.progress}</span> completed
                          </span>
                        </div>
                      </div>
                      <Link href="/inbox">
                        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold whitespace-nowrap">
                          View Messages
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Roadmaps Grid */}
                  <div className="p-6 lg:p-8 bg-muted/30">
                    <div className="mb-4">
                      <p className="font-semibold text-foreground text-sm uppercase tracking-wide">Learning Roadmaps</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {course.roadmaps.map((roadmap) => (
                        <Link key={roadmap.id} href={`/roadmap/${roadmap.id}`} className="group">
                          <div className="border-2 border-border rounded-lg p-6 text-center bg-card group-hover:border-accent group-hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between">
                            <div className="space-y-3">
                              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                                {roadmap.name}
                              </p>
                              <h4 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                                {roadmap.topic}
                              </h4>
                            </div>
                            <Button
                              variant="outline"
                              className="mt-4 rounded-lg font-semibold border-border hover:border-accent group-hover:bg-muted transition-all bg-transparent"
                            >
                              Start Learning
                            </Button>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Available Courses Section */}
          {availableCourses.length > 0 && (
            <section className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Available Challenges</h2>
                <p className="text-sm text-muted-foreground">Explore new learning paths and request enrollment</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {availableCourses.map((course) => (
                  <div
                    key={course.id}
                    className="border-2 border-border rounded-xl p-6 lg:p-8 bg-card hover:border-accent hover:shadow-lg transition-all duration-200 flex flex-col"
                  >
                    <div className="space-y-3 mb-6 flex-1">
                      <h3 className="text-xl font-bold text-foreground">{course.name}</h3>
                      <p className="text-muted-foreground text-base">{course.description}</p>
                      <div className="pt-2">
                        <span className="inline-block px-3 py-1 bg-muted text-muted-foreground text-sm font-semibold rounded-full">
                          Not Enrolled
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground">{course.roadmaps.length} Learning Roadmaps</p>
                        <ul className="mt-2 space-y-1 text-xs">
                          {course.roadmaps.slice(0, 2).map((rm) => (
                            <li key={rm.id}>
                              <span className="text-accent font-bold">-</span> {rm.topic}
                            </li>
                          ))}
                          {course.roadmaps.length > 2 && (
                            <li>
                              <span className="text-accent font-bold">-</span> and {course.roadmaps.length - 2} more
                            </li>
                          )}
                        </ul>
                      </div>
                      <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all hover:shadow-md">
                        Request Enrollment
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}
