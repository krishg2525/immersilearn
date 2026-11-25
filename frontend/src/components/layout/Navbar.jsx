import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/context/AuthContext";
import {
  Menu,
  X,
  Sun,
  Moon,
  Layers,
} from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Courses", href: "#courses" },
  { label: "AR/VR", href: "#ar-vr" },
];

function AnimatedLoginIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} overflow-visible shrink-0`}
    >
      {/* Fixed Door / Gate */}
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      {/* Arrow moving rightwards into the gate on hover */}
      <g className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">
        <polyline points="10 17 15 12 10 7" />
        <line x1="15" x2="3" y1="12" y2="12" />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [prevLocationKey, setPrevLocationKey] = useState(location.key);
  if (prevLocationKey !== location.key) {
    setPrevLocationKey(location.key);
    setMobileOpen(false);
  }

  const handleNavClick = (href) => {
    if (isLanding && href.startsWith("#")) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/" + href);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || !isLanding
          ? "bg-background border-b border-border"
          : "bg-background/95 border-b border-border/40"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center group cursor-pointer">
          <span className="text-lg font-extrabold tracking-tight text-foreground">
            Immersi<span className="text-primary">Learn</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        {isLanding && (
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-3.5 py-1.5 text-xs uppercase tracking-wider font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {!isLanding && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-md w-8 h-8 text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          )}

          {isAuthenticated ? (
            <Button
              onClick={() => navigate("/dashboard")}
              size="sm"
              className="hidden sm:flex text-xs font-semibold rounded-md h-8 px-3.5 bg-primary hover:bg-primary/90 text-primary-foreground shadow-none cursor-pointer"
            >
              Dashboard
            </Button>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/login")}
                className="hidden sm:flex text-xs font-semibold rounded-md h-8 px-3 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Log in
              </Button>
              <Button
                size="sm"
                onClick={() => navigate("/signup")}
                className="hidden sm:flex text-xs font-semibold rounded-md h-8 px-3.5 bg-primary hover:bg-primary/90 text-primary-foreground shadow-none cursor-pointer"
              >
                Get Started
              </Button>
            </>
          )}

          {/* Mobile Toggle */}
          {isLanding && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-md w-8 h-8"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && isLanding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left px-3 py-2 text-xs uppercase tracking-wider font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 border-t border-border mt-3 flex flex-col gap-2">
                {isAuthenticated ? (
                  <Button
                    onClick={() => navigate("/dashboard")}
                    size="sm"
                    className="w-full text-xs font-semibold rounded-md h-9 bg-primary text-primary-foreground"
                  >
                    Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate("/login")}
                      className="w-full text-xs font-semibold rounded-md h-9"
                    >
                      Log in
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => navigate("/signup")}
                      className="w-full text-xs font-semibold rounded-md h-9 bg-primary text-primary-foreground"
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
