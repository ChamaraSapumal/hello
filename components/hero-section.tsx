import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="pt-32 lg:pt-40 pb-20 lg:pb-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-muted-foreground">
                Engineer · Designer · Freelancer
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-balance">
                Find The Right
                <br />
                <span className="italic">Version</span> of Me.
              </h1>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Whether you need mechanical engineering expertise, modern web design, or freelance solutions — I've got
              you covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 py-6 text-sm">
                Download CV
                <ArrowDown className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-8 py-6 text-sm border-foreground/20 hover:bg-foreground/5 bg-transparent"
              >
                View Projects
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative circle */}
              <div className="absolute -top-4 -right-4 w-64 h-64 lg:w-80 lg:h-80 bg-secondary rounded-full" />

              {/* Profile image container */}
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-background shadow-2xl">
                <img
                  src="/professional-portrait-headshot-of-person-in-busine.jpg"
                  alt="Professional headshot"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-foreground text-background px-6 py-3 rounded-full">
                <p className="text-sm font-medium whitespace-nowrap">Chamara Sapumal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
