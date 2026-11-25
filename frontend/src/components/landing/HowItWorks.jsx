const steps = [
  {
    num: "01",
    title: "Select Class 9–10 Curriculum Unit",
    description:
      "Choose from CBSE syllabus modules covering Human Circulatory Anatomy, Animal Cytology, Electric Circuitry, and Organ Systems.",
    tag: "Curriculum Choice",
  },
  {
    num: "02",
    title: "Inspect in Interactive 3D & Tabletop AR",
    description:
      "Orbit 360°, inspect cross-sectional chambers, and isolate anatomical landmarks with spatial pin tracking on desktop or projected onto your desk.",
    tag: "Spatial Exploration",
  },
  {
    num: "03",
    title: "Verify Recall with Formative Quizzes",
    description:
      "Complete visual assessments mapped directly to the 3D model landmarks you just dissected. Progress updates dynamically in real-time.",
    tag: "Concept Mastery",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column (4 cols): Sticky Intro Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block">
              Learning Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              From abstract diagrams to intuitive spatial knowledge.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A structured 3-phase progression engineered to transition students from passive memorization to active physical understanding.
            </p>
          </div>

          {/* Right Column (8 cols): Staggered Timeline Progression */}
          <div className="lg:col-span-8 space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-[1px] before:bg-border">
            {steps.map((step) => (
              <div
                key={step.title}
                className="relative pl-10 sm:pl-12 group"
              >
                {/* Timeline node */}
                <div className="absolute left-0 top-1 w-8 h-8 rounded-md bg-card border border-border flex items-center justify-center font-mono text-xs font-bold text-foreground">
                  {step.num}
                </div>

                <div className="border border-border bg-card rounded-md p-6 space-y-2 hover:border-foreground/30 transition-colors">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-base text-foreground leading-snug">
                      {step.title}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                      {step.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
