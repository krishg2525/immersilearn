import { useState } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import {
  LayoutDashboard,
  BookOpen,
  Compass,
  TrendingUp,
  User,
  LogOut,
  Menu,
  GraduationCap,
  Sun,
  Moon,
  Users,
  Boxes,
  FileCheck,
  Sparkles,
  ChevronRight,
  HelpCircle,
} from "lucide-react";

const studentNav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Courses", href: "/dashboard/courses", icon: BookOpen },
  { label: "Explore 3D Library", href: "/explore", icon: Compass },
  { label: "Analytics & Progress", href: "/progress", icon: TrendingUp },
  { label: "Profile & Settings", href: "/profile", icon: User },
];

const teacherNav = [
  { label: "Educator Dashboard", href: "/teacher/dashboard", icon: LayoutDashboard },
  { label: "Students & Batches", href: "/teacher/students", icon: Users },
  { label: "3D Lesson Studio", href: "/teacher/courses", icon: Boxes },
  { label: "Quiz Studio", href: "/teacher/quizzes", icon: HelpCircle },
  { label: "Assignments Hub", href: "/teacher/assignments", icon: FileCheck },
  { label: "Class Analytics", href: "/teacher/analytics", icon: TrendingUp },
  { label: "Profile & School", href: "/teacher/profile", icon: User },
];

function SidebarContent({ onNavigate }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isTeacher } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const currentNav = isTeacher ? teacherNav : studentNav;

  const handleNav = (href) => {
    navigate(href);
    onNavigate?.();
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex flex-col h-full bg-sidebar/95 backdrop-blur-xl border-r border-sidebar-border select-none">
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-sidebar-border/60">
        <Link to="/" className="flex items-center group cursor-pointer">
          <div>
            <span className="text-lg font-extrabold tracking-tight block leading-tight text-sidebar-foreground">
              Immersi<span className="text-primary">Learn</span>
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">
                {isTeacher ? "Educator Suite" : "Student Dashboard"}
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Nav Items */}
      <div className="px-3 pt-4 pb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70 px-3">
          {isTeacher ? "Teacher Management" : "Learning Navigation"}
        </span>
      </div>

      <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto">
        {currentNav.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-primary/15 text-primary border border-primary/30 shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50 hover:border-border/40 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                />
                <span>{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Profile & Controls */}
      <div className="p-3 border-t border-sidebar-border/60 space-y-2 bg-sidebar-accent/10">
        {/* User Card */}
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-sidebar-accent/40 border border-sidebar-border/60">
          <Avatar className="w-9 h-9 shrink-0 ring-1 ring-border/50">
            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-violet-500/20 text-primary text-xs font-bold">
              {user?.name?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-semibold text-sidebar-foreground truncate">{user?.name || "Student"}</p>
            </div>
            <p className="text-[10px] text-muted-foreground truncate">
              {isTeacher ? user?.institution || "Educator" : `${user?.grade || "Class 10"} • ${user?.board || "CBSE"}`}
            </p>
          </div>
          <Badge
            variant="secondary"
            className={`text-[9px] px-1.5 py-0.5 shrink-0 font-medium ${
              isTeacher
                ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
            }`}
          >
            {isTeacher ? "Teacher" : "Student"}
          </Badge>
        </div>

        {/* Theme Toggle & Logout */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/60 border border-sidebar-border/40 transition-all cursor-pointer"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-sidebar-border/40 hover:border-destructive/30 transition-all cursor-pointer"
            title="Log out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const { isTeacher } = useAuth();

  return (
    <div className="min-h-screen bg-background flex relative overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-sidebar-border bg-sidebar flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 h-14 bg-background border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-accent text-foreground shrink-0 border border-border/40" aria-label="Open menu">
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-sidebar">
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
              </SheetHeader>
              <SidebarContent onNavigate={() => setSheetOpen(false)} />
            </SheetContent>
          </Sheet>
          <Link to={isTeacher ? "/teacher/dashboard" : "/dashboard"} className="flex items-center cursor-pointer">
            <span className="text-base font-extrabold tracking-tight text-foreground">
              Immersi<span className="text-primary">Learn</span>
            </span>
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 relative min-h-screen">
        <div className="relative z-10 pt-14 lg:pt-0 min-h-screen">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
