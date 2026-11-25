import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Curriculum: [
    { label: "Class 9 Science", href: "#courses" },
    { label: "Class 10 Science", href: "#courses" },
    { label: "Human Biology", href: "#courses" },
    { label: "Physics & Circuits", href: "#courses" },
  ],
  "Learning Modalities": [
    { label: "3D Interactive Models", href: "#features" },
    { label: "Tabletop AR Projection", href: "#ar-vr" },
    { label: "Virtual Reality Lab", href: "#ar-vr" },
    { label: "Interactive Quizzes", href: "#features" },
  ],
  Platform: [
    { label: "Student Dashboard", href: "/dashboard" },
    { label: "Educator Command Hub", href: "/teacher/dashboard" },
    { label: "NCERT Alignment", href: "#" },
    { label: "Documentation", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center group cursor-pointer">
              <span className="text-lg font-extrabold tracking-tight text-foreground">
                Immersi<span className="text-primary">Learn</span>
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Spatial 3D & Augmented Reality EdTech platform engineered for CBSE Class 9 & 10 Science curriculum.
            </p>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-3">
              <h3 className="text-xs uppercase tracking-wider font-semibold text-foreground">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} ImmersiLearn. Built for spatial science education.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Research Study
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
