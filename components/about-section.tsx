"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const tabs = [
  {
    id: "about",
    label: "About Me",
    content: {
      title: "A versatile professional in a specialized world.",
      description:
        "I bridge the gap between mechanical engineering, digital design, and freelance innovation. With a unique combination of technical expertise and creative problem-solving, I bring a holistic approach to every project I undertake.",
      details: [
        { label: "Location", value: "Your City, Country" },
        { label: "Experience", value: "X+ Years" },
        { label: "Projects", value: "50+ Completed" },
      ],
    },
  },
  {
    id: "skills",
    label: "Skillset",
    content: {
      title: "Technical mastery meets creative vision.",
      description:
        "From SolidWorks to React, from thermal analysis to UI/UX design — my diverse skill set allows me to tackle challenges from multiple angles and deliver comprehensive solutions.",
      details: [
        { label: "Engineering", value: "CAD, FEA, CFD" },
        { label: "Development", value: "React, Next.js" },
        { label: "Design", value: "Figma, Adobe" },
      ],
    },
  },
  {
    id: "experience",
    label: "Experience",
    content: {
      title: "Years of hands-on expertise.",
      description:
        "My journey spans across industries and disciplines, from manufacturing floors to startup offices, from engineering firms to digital agencies. Each experience has shaped my unique approach.",
      details: [
        { label: "Industries", value: "Manufacturing, Tech, Consulting" },
        { label: "Clients", value: "Startups to Enterprises" },
        { label: "Focus", value: "Quality & Innovation" },
      ],
    },
  },
]

export function AboutSection() {
  const [activeTab, setActiveTab] = useState("about")
  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content

  return (
    <section id="about" className="py-20 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 lg:mb-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-3 text-sm font-medium rounded-full transition-all",
                activeTab === tab.id
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-secondary">
              <img
                src="/professional-workspace-desk-setup-with-monitors.jpg"
                alt="Professional workspace"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-foreground/20 rounded-2xl -z-10" />
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
              {activeContent?.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{activeContent?.description}</p>

            {/* Details Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              {activeContent?.details.map((detail, index) => (
                <div key={index}>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{detail.label}</p>
                  <p className="font-medium text-sm">{detail.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
