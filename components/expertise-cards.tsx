import { Cog, Code, Briefcase, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const expertiseAreas = [
  {
    icon: Cog,
    title: "Mechanical Engineering",
    description:
      "CAD design, product development, thermal analysis, and engineering solutions for complex mechanical systems.",
    href: "https://chamarasapumal.github.io",
    skills: ["CAD/CAM", "FEA Analysis", "Product Design", "Manufacturing"],
  },
  {
    icon: Code,
    title: "Web Design & Development",
    description:
      "Modern, responsive websites and web applications built with cutting-edge technologies and best practices.",
    href: "https://chamarasapumal.github.io/me",
    skills: ["React/Next.js", "UI/UX Design", "Full Stack", "E-commerce"],
  },
  {
    icon: Briefcase,
    title: "Freelancing Services",
    description:
      "Flexible, project-based work across multiple disciplines. Available for consulting and collaboration.",
    href: "https://chamarasapumal.github.io/ca",
    skills: ["Consulting", "Project Work", "Technical Writing", "Training"],
  },
]

export function ExpertiseCards() {
  return (
    <section id="expertise" className="py-20 lg:py-32 px-6 lg:px-12 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Areas of Expertise</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-balance">
            Three Domains,
            <br />
            <span className="italic">One Professional.</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {expertiseAreas.map((area, index) => (
            <Link key={index} href={area.href} target="_blank" rel="noopener noreferrer" className="group">
              <div className="h-full p-8 lg:p-10 bg-background border border-border rounded-2xl hover:border-foreground/30 hover:shadow-lg transition-all duration-300">
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center bg-secondary rounded-xl mb-6 group-hover:bg-foreground group-hover:text-background transition-colors">
                  <area.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl lg:text-2xl">{area.title}</h3>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{area.description}</p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {area.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="text-xs px-3 py-1 bg-secondary text-muted-foreground rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
