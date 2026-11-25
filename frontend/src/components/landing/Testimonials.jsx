const testimonials = [
  {
    name: "Priya Mehta",
    role: "Class 10 Student • CBSE Board",
    initials: "PM",
    text: "The 3D cardiac cross-sections made the blood flow pathways finally click for my board exam prep. It takes minutes instead of hours of memorization.",
  },
  {
    name: "Rohan Sharma",
    role: "Class 9 Student • CBSE Board",
    initials: "RS",
    text: "Being able to inspect cell organelles from every angle helped me visualize the functions of the mitochondria and nucleus immediately.",
  },
  {
    name: "Dr. Kavitha Nair",
    role: "Senior STEM Educator • Bangalore",
    initials: "KN",
    text: "The educator batch analytics give me immediate insight into which topics my students struggle with before we even start chapter reviews.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block mb-2">
            Field Perspectives
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            What Students & Educators Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Real feedback from Class 9 & 10 learners and science faculty using interactive 3D in their daily study workflow.
          </p>
        </div>

        {/* Asymmetric Quote Spotlight: 7 cols Featured + 5 cols Stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Featured Teacher Quote (7 cols) */}
          <div className="lg:col-span-7 border border-border bg-card rounded-md p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-primary uppercase">
                Educator Feedback
              </span>
              <blockquote className="text-lg sm:text-xl font-medium text-foreground leading-relaxed">
                “ImmersiLearn has transformed our biology lab sessions. The 3D cross-sections and batch mastery diagnostics give me instant insight into which concepts students struggle with before board exam reviews.”
              </blockquote>
            </div>

            <div className="pt-6 border-t border-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm border border-border shrink-0">
                KN
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Dr. Kavitha Nair</p>
                <p className="text-xs text-muted-foreground">Senior STEM Faculty • Bangalore</p>
              </div>
            </div>
          </div>

          {/* Staggered Student Quotes (5 cols) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="border border-border bg-card rounded-md p-6 space-y-4">
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                “The 3D cardiac cross-sections made the blood flow pathways finally click for my board exam prep. It takes minutes instead of hours of 2D memorization.”
              </p>
              <div className="flex items-center gap-2.5 pt-2 border-t border-border text-xs">
                <span className="font-bold text-foreground">Priya Mehta</span>
                <span className="text-muted-foreground">• Class 10 CBSE</span>
              </div>
            </div>

            <div className="border border-border bg-card rounded-md p-6 space-y-4">
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                “Being able to inspect cell organelles and mitochondria from every angle helped me visualize cellular respiration immediately.”
              </p>
              <div className="flex items-center gap-2.5 pt-2 border-t border-border text-xs">
                <span className="font-bold text-foreground">Rohan Sharma</span>
                <span className="text-muted-foreground">• Class 9 CBSE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
