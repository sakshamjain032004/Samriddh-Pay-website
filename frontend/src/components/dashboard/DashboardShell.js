import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { DemoBanner, DemoBadge } from "@/components/DemoBanner";
import { VideoModal } from "@/components/VideoModal";
import { useAuth } from "@/context/AuthContext";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Menu, Bell, ChevronDown, LogOut, PlayCircle, User, LifeBuoy } from "lucide-react";

export function DashboardShell({ role, nav, displayName, children }) {
  const navigate = useNavigate();
  const { user, demoRole, logout, exitDemo } = useAuth();
  const [active, setActive] = useState(nav[0]?.id);
  const [video, setVideo] = useState(false);
  const [open, setOpen] = useState(false);
  const isFarmer = role === "farmer";
  const isDemo = demoRole === role;
  const accent = isFarmer ? "green" : "indigo";

  const go = (id) => {
    setActive(id);
    setOpen(false);
    const el = document.getElementById(`sec-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogout = () => {
    if (isDemo) { exitDemo(); navigate("/login"); }
    else { logout(); navigate("/"); }
  };

  const SidebarInner = () => (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo /></div>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map((n) => (
          <button
            key={n.id}
            onClick={() => go(n.id)}
            data-testid={`sidebar-${n.id}`}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              active === n.id
                ? isFarmer ? "bg-green-50 text-green-700" : "bg-indigo-50 text-indigo-700"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            <n.icon className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} /> {n.label}
          </button>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-3">
        <button onClick={handleLogout} data-testid="dashboard-logout" className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600">
          <LogOut className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} /> {isDemo ? "Exit Demo" : "Logout"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {isDemo && <DemoBanner role={role} />}

      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block" style={{ top: isDemo ? 37 : 0 }}>
        <SidebarInner />
      </aside>

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6" style={{ top: isDemo ? 37 : 0 }}>
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" data-testid="dashboard-menu-toggle" aria-label="Menu"><Menu className="h-5 w-5" /></button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0"><SidebarInner /></SheetContent>
              </Sheet>
            </div>
            {isDemo && <DemoBadge className="hidden sm:inline-flex" />}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={() => setVideo(true)} data-testid="dashboard-watch-demo" className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-600 sm:flex">
              <PlayCircle className="h-4 w-4" /> Watch Demo
            </button>
            <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Notifications" data-testid="dashboard-notifications">
              <Bell className="h-5 w-5" />
              <span className={`absolute right-1.5 top-1.5 h-2 w-2 rounded-full ${isFarmer ? "bg-green-500" : "bg-indigo-500"}`} />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-xl border border-slate-200 py-1.5 pl-2 pr-2.5 hover:bg-slate-50" data-testid="dashboard-user-menu">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${isFarmer ? "bg-green-600" : "bg-indigo-600"}`}>
                    {(displayName || "U").slice(0, 1)}
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block text-xs font-semibold text-slate-800">{displayName}</span>
                    <span className="block text-[0.65rem] capitalize text-slate-400">{role} Account</span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => go(nav[nav.length - 2]?.id)}><User className="mr-2 h-4 w-4" /> Profile</DropdownMenuItem>
                <DropdownMenuItem onClick={() => go(nav[nav.length - 1]?.id)}><LifeBuoy className="mr-2 h-4 w-4" /> Help &amp; Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600"><LogOut className="mr-2 h-4 w-4" /> {isDemo ? "Exit Demo" : "Logout"}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>

      <VideoModal open={video} onOpenChange={setVideo} />
    </div>
  );
}

export function StatusPill({ status }) {
  const map = {
    Successful: "bg-green-100 text-green-700",
    Pending: "bg-amber-100 text-amber-700",
    Failed: "bg-red-100 text-red-700",
    Awaiting: "bg-indigo-100 text-indigo-700",
    Settled: "bg-green-100 text-green-700",
    "In Transit": "bg-amber-100 text-amber-700",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${map[status] || "bg-slate-100 text-slate-600"}`}>{status}</span>;
}
