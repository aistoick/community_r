import Link from "next/link"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={false} currentUser="" />

      {/* Hero Section */}
      <section className="px-6 py-24 lg:py-32 border-b border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-pretty leading-tight">
                  Learn to Code for Free. Level Up Monthly.
                </h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed italic max-w-xl">
                A structured, beginner-friendly learning community that gives you a clear coding roadmap, monthly exams,
                and real progress.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all hover:shadow-lg"
                  >
                    Get Started
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-lg font-semibold border-2 border-border hover:bg-muted transition-all bg-transparent"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Code visualization */}
            <div className="hidden lg:block bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 rounded-xl p-8 text-white font-mono text-sm overflow-hidden h-96 flex flex-col justify-center shadow-2xl border border-slate-700">
              <div className="space-y-3 opacity-90">
                <div className="text-amber-400 text-xs">// Start your coding journey</div>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-white">learn</span>{" "}
                  <span className="text-gray-400">=</span> <span className="text-orange-400">true</span>
                </div>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-white">progress</span>{" "}
                  <span className="text-gray-400">=</span> <span className="text-amber-400">'monthly'</span>
                </div>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-white">community</span>{" "}
                  <span className="text-gray-400">=</span> <span className="text-amber-400">'supportive'</span>
                </div>
                <div className="pt-4 text-green-400">
                  <span className="text-gray-400">// </span>Ship your skills
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Complete the Journey. Get Rewarded!</h2>
            <p className="text-muted-foreground text-lg">
              Join successful students earning certificates and real skills
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl border border-border p-8 space-y-4 hover:shadow-lg transition-shadow duration-200">
              <div className="text-5xl">🎓</div>
              <h3 className="text-2xl font-bold">Official Certificate</h3>
              <p className="text-muted-foreground leading-relaxed">
                Students who successfully complete the 3-month program and pass all evaluations receive an official
                RAKUN COMMUNITY Certificate along with special gifts as a token of appreciation.
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-8 space-y-4 hover:shadow-lg transition-shadow duration-200">
              <div className="text-5xl">📈</div>
              <h3 className="text-2xl font-bold">Structured Learning Path</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our carefully designed roadmaps take you from beginner to intermediate, with hands-on projects and
                monthly assessments to track your progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold">Ready to Start Your Journey?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join thousands of students in our community and level up your coding skills with structured learning and
            real community support.
          </p>
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary rounded-lg font-semibold transition-all hover:shadow-lg"
            >
              Start Learning Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
