import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/sapumal-aryarathne" },
  { icon: Github, label: "GitHub", href: "https://github.com/sapumal-aryarathne" },
  { icon: Mail, label: "Email", href: "mailto:chamarasecu.21@gmail.com" },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32 px-6 lg:px-12 bg-foreground text-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-background/60">Let's Connect</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                Have a project in mind?
                <br />
                <span className="italic">Let's talk.</span>
              </h2>
            </div>

            <p className="text-background/70 text-lg leading-relaxed max-w-md">
              Whether you're a recruiter, client, or collaborator — I'd love to hear from you. Choose the platform that
              works best for you.
            </p>

            <Button className="bg-background text-foreground hover:bg-background/90 rounded-full px-8 py-6 text-sm">
              Send a Message
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Right Content - Contact Cards */}
          <div className="space-y-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 bg-background/5 hover:bg-background/10 border border-background/10 rounded-xl transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-background/10 rounded-full">
                    <link.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{link.label}</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-background/50 group-hover:text-background group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            ))}

            {/* Email Display */}
            <div className="p-6 bg-background/5 border border-background/10 rounded-xl">
              <p className="text-sm text-background/60 mb-2">Email me directly</p>
              <p className="font-mono text-lg">chamarasapumal.21@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
