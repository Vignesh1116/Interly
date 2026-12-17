import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Headphones,
  Keyboard,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  Settings,
  Sparkles,
  UserCheck,
  Users,
  Video,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface NavItem {
  to: string;
  label: string;
  shortLabel: string;
  group: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Command Center", shortLabel: "Home", group: "Mastery Core", icon: <LayoutDashboard className="h-4 w-4 shrink-0" /> },
  { to: "/mistake-analyzer", label: "Mistake Analyzer", shortLabel: "Mistakes", group: "Mastery Core", icon: <AlertTriangle className="h-4 w-4 shrink-0" /> },
  { to: "/grammar", label: "Grammar Academy", shortLabel: "Grammar", group: "Mastery Core", icon: <BookOpen className="h-4 w-4 shrink-0" /> },
  { to: "/sentence-lab", label: "Sentence Master", shortLabel: "Sentences", group: "Mastery Core", icon: <Sparkles className="h-4 w-4 shrink-0" /> },

  { to: "/communication", label: "Speaking Studio", shortLabel: "Speak", group: "Speaking & Thinking", icon: <Mic className="h-4 w-4 shrink-0" /> },
  { to: "/speak-without-fear", label: "Speak Without Fear", shortLabel: "Think", group: "Speaking & Thinking", icon: <BrainCircuit className="h-4 w-4 shrink-0" /> },
  { to: "/conversation-simulator", label: "Conversation Simulator", shortLabel: "Chat", group: "Speaking & Thinking", icon: <MessageCircle className="h-4 w-4 shrink-0" /> },
  { to: "/listening", label: "Listening & Vocabulary", shortLabel: "Listen", group: "Speaking & Thinking", icon: <Headphones className="h-4 w-4 shrink-0" /> },

  { to: "/hr-master", label: "Interview Preparation", shortLabel: "Interview", group: "Interviews & Practice", icon: <UserCheck className="h-4 w-4 shrink-0" /> },
  { to: "/walkin-tracks", label: "Walk-in Role Tracks", shortLabel: "Roles", group: "Interviews & Practice", icon: <Briefcase className="h-4 w-4 shrink-0" /> },
  { to: "/mock-interview", label: "Mock Simulator", shortLabel: "Mock", group: "Interviews & Practice", icon: <Video className="h-4 w-4 shrink-0" /> },
  { to: "/aptitude", label: "Aptitude & Verbal", shortLabel: "Aptitude", group: "Interviews & Practice", icon: <CheckSquare className="h-4 w-4 shrink-0" /> },
  { to: "/typing-email", label: "Typing & Email Lab", shortLabel: "Typing", group: "Interviews & Practice", icon: <Keyboard className="h-4 w-4 shrink-0" /> },
  { to: "/gd-training", label: "Group Discussion", shortLabel: "GD", group: "Interviews & Practice", icon: <MessageSquare className="h-4 w-4 shrink-0" /> },

  { to: "/seven-day", label: "Walk-in Schedule", shortLabel: "Schedule", group: "Planning & Insights", icon: <CalendarDays className="h-4 w-4 shrink-0" /> },
  { to: "/walkin-planner", label: "Walk-in Planner", shortLabel: "Planner", group: "Planning & Insights", icon: <Users className="h-4 w-4 shrink-0" /> },
  { to: "/analytics", label: "Progress Reports", shortLabel: "Stats", group: "Planning & Insights", icon: <BarChart3 className="h-4 w-4 shrink-0" /> },
  { to: "/settings", label: "Learner Settings", shortLabel: "Settings", group: "Planning & Insights", icon: <Settings className="h-4 w-4 shrink-0" /> },
];

const NAV_GROUPS = [
  "Mastery Core",
  "Speaking & Thinking",
  "Interviews & Practice",
  "Planning & Insights",
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, activeProfile, contentOverview, switchProfile, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const profileDropdownRef = useRef<HTMLDivElement | null>(null);

  const currentNav = NAV_ITEMS.find((n) => n.to === location.pathname) || NAV_ITEMS[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#172033]">
      {/* Desktop Light White Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-[#E8EAF2] bg-white text-[#172033] transition-all duration-200 ease-out lg:flex ${
          sidebarCollapsed ? "w-[76px]" : "w-64"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E8EAF2] px-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#635BFF] via-[#8B5CF6] to-[#0EA5A4] text-xs font-extrabold text-white shadow-sm">
              JP
            </div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <p className="text-sm font-bold tracking-tight text-[#172033]">JobReady Pro</p>
                <p className="text-[11px] font-medium text-[#64748B]">Communication Mastery</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-lg p-1.5 text-[#64748B] transition duration-150 hover:bg-[#F0EEFF] hover:text-[#635BFF]"
          >
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Active Learner Switcher */}
        {!sidebarCollapsed && (
          <div className="border-b border-[#E8EAF2] p-3">
            <p className="mb-1.5 px-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              Learner Profile
            </p>
            <div className="space-y-1.5">
              {user?.profiles.map((p) => {
                const isSelected = p.id === activeProfile?.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => switchProfile(p.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-all duration-150 ${
                      isSelected
                        ? "bg-[#F0EEFF] text-[#172033] ring-1 ring-[#635BFF]/30 shadow-sm"
                        : "text-[#64748B] hover:bg-[#F7F8FC] hover:text-[#172033]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-sm"
                        style={{ backgroundColor: p.avatar_color || "#635BFF" }}
                      >
                        {p.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="truncate">
                        <p className={`truncate ${isSelected ? "font-bold text-[#172033]" : "font-medium"}`}>
                          {p.name}
                        </p>
                        <p className="truncate text-[10px] text-[#64748B]">{p.role_label}</p>
                      </div>
                    </div>
                    {isSelected && <span className="h-2 w-2 shrink-0 rounded-full bg-[#0EA5A4]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Grouped Navigation */}
        <nav className="flex-1 space-y-4 overflow-y-auto px-2.5 py-3.5">
          {NAV_GROUPS.map((group) => {
            const items = NAV_ITEMS.filter((i) => i.group === group);
            return (
              <div key={group}>
                {!sidebarCollapsed && (
                  <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {group}
                  </p>
                )}
                <div className="space-y-0.5">
                  {items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      title={sidebarCollapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-150 ${
                          sidebarCollapsed ? "justify-center px-2" : ""
                        } ${
                          isActive
                            ? "bg-[#F0EEFF] font-semibold text-[#635BFF] shadow-sm"
                            : "text-[#64748B] hover:bg-[#F7F8FC] hover:text-[#172033]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && !sidebarCollapsed && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#635BFF]" />
                          )}
                          <span
                            className={`transition-transform duration-150 group-hover:scale-110 ${
                              isActive ? "text-[#635BFF]" : "text-[#64748B] group-hover:text-[#635BFF]"
                            }`}
                          >
                            {item.icon}
                          </span>
                          {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-[#E8EAF2] p-3">
          <button
            type="button"
            onClick={logout}
            title={sidebarCollapsed ? "Sign Out" : undefined}
            className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] transition duration-150 hover:bg-[#FFF0F5] hover:text-rose-700 ${
              sidebarCollapsed ? "justify-center px-2" : ""
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className={`flex min-h-screen flex-col transition-all duration-200 ease-out ${
          sidebarCollapsed ? "lg:pl-[76px]" : "lg:pl-64"
        }`}
      >
        {/* Crisp Light Header */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#E8EAF2] bg-white/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-xl border border-[#E8EAF2] bg-white p-1.5 text-[#172033] transition hover:bg-[#F7F8FC] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#172033] lg:hidden">JobReady Pro</span>
              <span className="hidden text-sm font-semibold text-[#172033] lg:inline">
                {currentNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {contentOverview?.adaptive_state && (
              <span className="hidden items-center gap-1.5 rounded-full bg-[#E9F9F4] px-3 py-1 text-xs font-semibold capitalize text-[#0EA5A4] ring-1 ring-[#0EA5A4]/20 sm:inline-flex">
                <Compass className="h-3.5 w-3.5" />
                {contentOverview.adaptive_state.teaching_style.replace(/_/g, " ")}
              </span>
            )}

            {/* Quick Profile Switcher Dropdown */}
            <div className="relative" ref={profileDropdownRef}>
              <button
                type="button"
                aria-expanded={profileMenuOpen}
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E8EAF2] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#172033] shadow-soft transition duration-150 hover:border-[#635BFF]/35 hover:bg-[#F7F8FC]"
              >
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                  style={{ backgroundColor: activeProfile?.avatar_color || "#635BFF" }}
                >
                  {activeProfile?.name.charAt(0).toUpperCase() || "L"}
                </span>
                <span className="max-w-[120px] truncate">{activeProfile?.name || "Profile"}</span>
                <ChevronDown className={`h-3.5 w-3.5 text-[#64748B] transition-transform duration-150 ${profileMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {profileMenuOpen && (
                <div className="animate-dropdown-enter absolute right-0 mt-2 w-64 rounded-2xl border border-[#E8EAF2] bg-white p-1.5 shadow-elevated">
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Switch Learner (Isolated Data)
                  </p>
                  {user?.profiles.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        switchProfile(p.id);
                        setProfileMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition duration-150 ${
                        p.id === activeProfile?.id
                          ? "bg-[#F0EEFF] font-semibold text-[#635BFF]"
                          : "text-[#172033] hover:bg-[#F7F8FC]"
                      }`}
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="text-[10px] text-[#64748B]">{p.role_label}</span>
                    </button>
                  ))}
                  <div className="mt-1 border-t border-[#E8EAF2] pt-1">
                    <button
                      type="button"
                      onClick={logout}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-[#FFF0F5]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 overflow-x-hidden px-4 py-6 pb-24 sm:px-6 lg:pb-10">
          <div key={location.pathname} className="animate-page-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-around border-t border-[#E8EAF2] bg-white/95 px-1 py-1.5 backdrop-blur lg:hidden">
        {NAV_ITEMS.slice(0, 5).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex min-h-[42px] min-w-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 text-[10px] font-medium transition duration-150 ${
                isActive ? "bg-[#F0EEFF] font-semibold text-[#635BFF]" : "text-[#64748B]"
              }`
            }
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </NavLink>
        ))}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex min-h-[42px] min-w-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 text-[10px] font-medium text-[#64748B]"
        >
          <Menu className="h-4 w-4" />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile Slide-Over Light Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="fixed inset-0 bg-[#172033]/35 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white text-[#172033] shadow-elevated">
            <div className="flex h-14 items-center justify-between border-b border-[#E8EAF2] px-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#635BFF] to-[#0EA5A4] text-[11px] font-bold text-white">
                  JP
                </span>
                <span className="text-sm font-bold">JobReady Pro</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation drawer"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F7F8FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-3">
              {NAV_GROUPS.map((group) => (
                <div key={group}>
                  <p className="mb-1 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {group}
                  </p>
                  <div className="space-y-0.5">
                    {NAV_ITEMS.filter((i) => i.group === group).map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? "bg-[#F0EEFF] font-semibold text-[#635BFF]"
                              : "text-[#64748B] hover:bg-[#F7F8FC] hover:text-[#172033]"
                          }`
                        }
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
