import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function BlogsPage() {
  const blogs = [
    {
      id: 1,
      title: "Best Books for Coding",
      description: "Top recommended books by seniors",
      slug: "best-books-coding",
    },
    {
      id: 2,
      title: "Getting Started with React",
      description: "Learn modern React patterns and hooks",
      slug: "react-guide",
    },
    {
      id: 3,
      title: "Understanding Algorithms",
      description: "Master data structures and algorithms",
      slug: "algorithms-101",
    },
    {
      id: 4,
      title: "Backend Best Practices",
      description: "Learn to build scalable backend systems",
      slug: "backend-guide",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={true} currentUser="Xushnud E" />

      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">

          {/* Page title */}
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-3">Community Blogs</h1>
            <p className="text-muted-foreground text-lg">
              Learn from community members and stay updated with the latest insights.
            </p>
          </div>

          {/* Blog grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <Link key={blog.id} href={`/blog/${blog.slug}`} className="group">
                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-accent transition-all duration-200 h-full flex flex-col justify-between space-y-4 group-hover:bg-muted/40">

                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {blog.description}
                    </p>
                  </div>

                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full rounded-lg font-semibold transition-all group-hover:shadow-md">
                    Read More
                  </Button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
