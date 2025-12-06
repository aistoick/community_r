import Header from "@/components/header"
import Image from "next/image"

export default function AboutPage() {
  const leads = [
    {
      id: 1,
      name: "Firuz Juraev",
      role: "CEO & Co-Founder",
      image: "firuz.png",
      bio: "Visionary leader driving community education",
    },
    {
      id: 2,
      name: "Umid Juraqulov",
      role: "Co-Founder",
      image: "umid.png",
      bio: "Building scalable learning platforms",
    },
    {
      id: 3,
      name: "Asilbek Karimov",
      role: "Technical Lead & Co-Founder",
      image: "asilbek.png",
      bio: "Ensuring technical excellence",
    },
  ]

  const coordinators = [
    {
      id: 1,
      name: "Community Coordinator",
      image: "rakunn.png",
      role: "Organizing programs and events",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={true} currentUser="Xushnud E" />

      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto space-y-20">

          {/* Hero */}
          <div className="text-center space-y-4 py-8">
            <h1 className="text-5xl font-bold">About RAKUN Community</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A structured, beginner-friendly learning community dedicated to helping developers level up their skills.
            </p>
          </div>

          {/* Leads */}
          <section className="space-y-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Leadership Team</h2>
              <p className="text-muted-foreground">Meet the visionaries behind RAKUN Community</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-card border border-border rounded-xl p-8 text-center space-y-4 hover:shadow-lg hover:border-accent transition-all"
                >
                  <div className="w-32 h-32 rounded-2xl overflow-hidden mx-auto">
                    <Image
                      src={lead.image}
                      alt={lead.name}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <h3 className="text-2xl font-bold">{lead.name}</h3>
                  <p className="text-accent font-semibold">{lead.role}</p>
                  <p className="text-muted-foreground text-sm">{lead.bio}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Examiners */}
          <section className="space-y-10 py-8 border-y border-border">
            <h2 className="text-3xl font-bold">Examiners</h2>
            <p className="text-muted-foreground">Expert evaluators ensuring quality education</p>

            <div className="bg-muted/30 border border-border rounded-lg p-12 text-center">
              <p className="text-muted-foreground">Examiners roster coming soon</p>
            </div>
          </section>

          {/* Coordinators */}
          <section className="space-y-10">
            <h2 className="text-3xl font-bold">Coordinators</h2>
            <p className="text-muted-foreground">Keeping our community organized and thriving</p>

            <div className="grid md:grid-cols-3 gap-8">
              {coordinators.map((coord) => (
                <div
                  key={coord.id}
                  className="bg-card border border-border rounded-xl p-8 text-center space-y-4 hover:shadow-lg hover:border-accent transition-all"
                >
                  <div className="w-32 h-32 rounded-2xl overflow-hidden mx-auto">
                    <Image
                      src={coord.image}
                      alt={coord.name}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <h3 className="text-2xl font-bold">{coord.name}</h3>
                  <p className="text-muted-foreground text-sm">{coord.role}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
