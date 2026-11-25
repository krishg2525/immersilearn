import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-border bg-card rounded-md p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block">
              Begin Learning Today
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Ready to learn science in three dimensions?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Join Class 9 & 10 learners and science educators using spatial 3D simulations and tabletop AR for conceptual retention.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              size="lg"
              onClick={() => navigate("/signup")}
              className="h-11 px-6 text-xs uppercase tracking-wider font-semibold rounded-md bg-primary hover:bg-primary/90 text-primary-foreground shadow-none gap-2 w-full sm:w-auto"
            >
              Get Started as Student
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/signup")}
              className="h-11 px-6 text-xs uppercase tracking-wider font-semibold rounded-md border-border hover:bg-muted text-foreground gap-2 w-full sm:w-auto"
            >
              Educator Portal
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
